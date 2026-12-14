import template from './home.html';

class HomeController implements ng.IController {
    welcome: string = 'Hola, AngularJS + TypeScript';
    constructor() {
    }
}

export class HomeComponent implements ng.IComponentOptions {
    static NAME: string = 'homeView';
    controller: any;
    template: string;
    constructor() {
        this.controller = HomeController;
        this.template = template;
    }
}
