import template from './app.component.html';

class AppController implements ng.IController {
    static $inject = ['$state'];
    constructor(public $state: ng.ui.IStateService) {
        $state.go('app.home');
    }
}

export class AppComponent implements ng.IComponentOptions {
    static NAME: string = 'appView';
    controller: any;
    template: string;
    constructor() {
        this.controller = AppController;
        this.template = template;
    }
}
