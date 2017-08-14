import { Injectable } from '@angular/core';

import { Material } from './material';

@Injectable()
export class MaterialsService {
    materials: Object;

    constructor() {
        this.materials = {
            Iron: new Material('Iron', 10, 7850, 542500, 1085000, 319, 155000, 310000, 189),
            HumanSkin: new Material('Human Skin', 1, 1000, 10000, 10000, 50000, 20000, 20000, 50000)
        };
    }

    getMaterial(mat: string) {
      return this.materials[mat];
    }
}
