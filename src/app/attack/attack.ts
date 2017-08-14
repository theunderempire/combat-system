import { AttackType } from './attack-type.enum';

export class Attack {
    constructor(
        public name: string,
        public attackType: AttackType,
        public contactArea: number,
        public penetration: number,
        public velocity: number
    ) {}
}
