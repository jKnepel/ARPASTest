import * as THREE from 'three';

export class Cube {
    constructor(scene) {
        const geometry = new THREE.BoxGeometry( 1, 1, 1 );
        const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
        this.mesh = new THREE.Mesh( geometry, material );
        scene.add(this.mesh);
    }

    update(elapsedTime, directionalInput) {
        this.mesh.rotation.x = elapsedTime * 0.5;
        this.mesh.rotation.y = elapsedTime * 0.5;

        switch (directionalInput) {
            case 'left':
                this.mesh.position.x -= 1;
                break;
            case 'right':
                this.mesh.position.x += 1;
                break;
            case 'up':
                this.mesh.position.y += 1;
                break;
            case 'down':
                this.mesh.position.y -= 1;
                break;
            default:
                break;
        }
    }
}
