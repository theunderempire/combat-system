import { BodyPart } from './body-part';
import { MaterialsService } from '../material/materials.service';

export class Body {
    torso: BodyPart;

    constructor(private materialsService: MaterialsService) {
        this.torso = new BodyPart('Torso', materialsService.getMaterial('HumanSkin'));
    }
}
