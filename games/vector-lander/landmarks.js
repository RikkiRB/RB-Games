import * as THREE from 'three';

// Carved stone arches give pilots clear, flyable openings away from the mission route.
export function createLandmarks(scene, terrain) {
  const colliders = [];
  const stone = new THREE.MeshStandardMaterial({color: 0x957f82, flatShading: true, roughness: .95});
  const band = new THREE.MeshStandardMaterial({color: 0xc4a899, flatShading: true, roughness: 1});
  const sites = [[-62,-18],[-45,-77],[-80,-160],[0,-160],[80,-160],[-160,-80],[-80,160]];
  for (let n=0; n<sites.length; n++) {
    const [x,z]=sites[n];
    const y=terrain(x,z);
    if (y < 0) continue;
    const group=new THREE.Group();
    group.position.set(x,y,z);
    scene.add(group);
    for (const side of [-1,1]) {
      const column=new THREE.Mesh(new THREE.CylinderGeometry(2.1,3.4,23,7),stone);
      column.position.set(side*8,11,0);
      column.rotation.z=side*.08;
      group.add(column);
      const cap=new THREE.Mesh(new THREE.CylinderGeometry(2.5,2.8,1.3,7),band);
      cap.position.set(side*8,21.9,0);
      group.add(cap);
      colliders.push({x:x+side*8,z,y0:y-2,y1:y+23,rx:3.3,rz:3.3});
    }
    const crown=new THREE.Mesh(new THREE.BoxGeometry(20,3.5,4.8),stone);
    crown.position.set(0,23,0);
    crown.rotation.z=(n%2?1:-1)*.035;
    group.add(crown);
    colliders.push({x,z,y0:y+21,y1:y+25,rx:10,rz:3});
  }
  return {
    collides(position, radius=1.1) {
      return colliders.some(c => Math.abs(position.x-c.x)<c.rx+radius &&
        Math.abs(position.z-c.z)<c.rz+radius &&
        position.y+radius>c.y0 && position.y-radius<c.y1);
    }
  };
}
