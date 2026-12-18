/* Grounded main-track wall contact. Shared by the browser and the race engine. */
(function (root) {
  'use strict';
  const EPS = 0.12;
  const WALL_OFFSET = 20; // same inward face as the main-track rail mesh
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

  // Rounded kart outline matches the wheel width and nose without catching square corners.
  function support(forwardToNormal, monster) {
    const f = Math.min(1, Math.abs(forwardToNormal));
    return (6 + 18*f + 10*Math.sqrt(1-f*f)) * (monster ? 1.55 : 1);
  }

  // Return null only when the local rail cannot be resolved (e.g. folded tight inner radius).
  // Straight/inside reason is represented as zero depth, not an unresolved contact.
  function contact(x, y, angle, monster, points, index, width) {
    const p = points[index], n = points.length, wall = width/2 + WALL_OFFSET;
    const sampleLat = (x-p.x)*p.nx + (y-p.y)*p.ny;
    if (Math.abs(sampleLat) < wall - (monster ? 51 : 34)) return {depth:0,clear:true};
    const side = Math.sign(sampleLat) || 1;
    let nearest = Infinity, hit = null;
    for (let j=-7; j<=6; j++) {
      const a=points[(index+j+n)%n], b=points[(index+j+1+n)%n];
      const ax=a.x+side*wall*a.nx, ay=a.y+side*wall*a.ny;
      const dx=b.x+side*wall*b.nx-ax, dy=b.y+side*wall*b.ny-ay;
      const d2=dx*dx+dy*dy;
      if(d2<.0001 || dx*a.tx+dy*a.ty<=0) continue;
      const q = Math.max(0, Math.min(1, ((x-ax)*dx+(y-ay)*dy)/d2));
      const rx=x-ax-q*dx, ry=y-ay-q*dy, dist=rx*rx+ry*ry;
      if(dist >= nearest) continue;
      nearest=dist;
      const len=Math.sqrt(d2), tx=dx/len, ty=dy/len;
      const nx=-ty*side, ny=tx*side;
      const f=Math.cos(angle)*nx+Math.sin(angle)*ny;
      hit={nx,ny,tx,ty,f,depth:rx*nx+ry*ny+support(f, monster)};
    }
    return hit;
  }

  // Apply only the outward impact response. Don't turn a retreat or a reverse slide
  // into forward motion. Tangential position is unchanged by the contact correction.
  function resolve(kart, monster, points, index, width) {
    const hit=contact(kart.x,kart.y,kart.a,monster,points,index,width);
    if (!hit) return null;
    if(hit.depth <= EPS) {
      if(hit.clear || hit.depth < -2.5) kart.onRail=false;
      return false;
    }
    kart.x -= (hit.depth+EPS)*hit.nx;
    kart.y -= (hit.depth+EPS)*hit.ny;
    const impact=Math.max(0,hit.f*Math.sign(kart.v));
    if(impact > .015) {
      kart.v *= kart.onRail ? (1-.011*impact) : (1-.33*impact**1.45);
      const along=Math.cos(kart.a)*hit.tx+Math.sin(kart.a)*hit.ty;
      // On an almost perpendicular hit use a deterministic tangent, leaving steering to the driver.
      const target=Math.atan2(hit.ty,hit.tx)+(along < 0 ? Math.PI : 0);
      kart.a += wrap(target-kart.a)*(.18 + .19*impact);
    }
    kart.onRail=true;
    return true;
  }
  const api=Object.freeze({contact,resolve,support,WALL_OFFSET});
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.QuizKartWallContact=api;
})(globalThis);
