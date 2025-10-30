export class Light {
    constructor(name) {
        this.name = name;
    }


    switchOn() {
        console.log(this.name + " is now ON");
    }
    switchOff() {
        console.log(this.name + " is now OFF");
    }
}