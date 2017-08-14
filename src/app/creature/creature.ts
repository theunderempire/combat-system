import { Weapon } from '../weapon/weapon';
import { Attack } from '../attack/attack';
import { Body } from './body';
import { MaterialsService } from '../material/materials.service';

export class Creature {
    skill = 1;
    size = 60000;
    avgSize = 60000;
    strength = 1250;

    body: Body;
    weapon: Weapon;
    currentAttack: Attack;
    currentAttackMomentum: number;

    constructor(materialsService: MaterialsService) {
        this.body = new Body(materialsService);
    }

    // M = Skill * Size * Str * Vel / (10^6 * (1 + i_Size/(w_density*w_size)))
    performsAttack(attack: Attack) {
        this.currentAttack = attack;
        this.currentAttackMomentum = this.calculateAttackMomentum();

        return this;
    }

    onTarget(target: Creature) {
        // For edged Weapons, not using quality for now
        // (aSY/wSY + (A+1)*aSF/wSF) * (10 + 2*a_quality) / (Sha * w_quality)

        const targetArmor = target.getBodyParts().torso.material;

        const aSY = targetArmor.shearYield;
        const wSY = this.weapon.material.shearYield;
        const A = this.currentAttack.contactArea;
        const aSF = targetArmor.shearFracture;
        const wSF = this.weapon.material.shearFracture;

        const armorStrength = (aSY / wSY + (A + 1) * aSF / wSF) * (10 + 2);

        console.log(this.currentAttackMomentum, armorStrength);
    }

    calculateAttackMomentum() {
        const Skill = this.skill;
        const Size = this.avgSize;
        const Str = this.strength;
        const Vel = this.currentAttack.velocity;
        const i_Size = this.size;
        const w_density = this.weapon.material.density;
        const w_size = this.weapon.size;

        return Skill * Size * Str * Vel / (1000000 * (1 + i_Size / (w_density * w_size)));
    };

    getBodyParts() {
        return this.body;
    }
}
