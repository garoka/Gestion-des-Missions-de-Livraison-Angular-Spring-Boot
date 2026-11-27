"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AddMissionComponent = void 0;
var core_1 = require("@angular/core");
var forms_1 = require("@angular/forms");
var AddMissionComponent = /** @class */ (function () {
    function AddMissionComponent(ps, route, activatedRoute) {
        this.ps = ps;
        this.route = route;
        this.activatedRoute = activatedRoute;
        this.villesTunisiennes = [
            'Ariana',
            'Béja',
            'Ben Arous',
            'Bizerte',
            'Gabès',
            'Gafsa',
            'Jendouba',
            'Kairouan',
            'Kasserine',
            'Kébili',
            'Le Kef',
            'Mahdia',
            'La Manouba',
            'Médenine',
            'Monastir',
            'Nabeul',
            'Sfax',
            'Sidi Bouzid',
            'Siliana',
            'Sousse',
            'Tataouine',
            'Tozeur',
            'Tunis',
            'Zaghouan'
        ];
        // Tableaux pour les sélects
        this.plans = [
            'Plan A',
            'Plan B',
            'Plan C',
            'Plan Stratégique',
            'Plan Opérationnel',
            'Plan d\'urgence'
        ];
        this.products = [
            'Produit 1',
            'Produit 2',
            'Produit 3',
            'Produit 4',
            'Produit 5',
            'Service A',
            'Service B'
        ];
        this.types = [
            'Audit',
            'Formation',
            'Inspection',
            'Consultation',
            'Support',
            'Maintenance',
            'Installation'
        ];
    }
    AddMissionComponent.prototype.dateValidator = function (control) {
        var _a, _b;
        var dateDebut = (_a = control.get('dateDebutMission')) === null || _a === void 0 ? void 0 : _a.value;
        var dateFin = (_b = control.get('dateFinMission')) === null || _b === void 0 ? void 0 : _b.value;
        if (!dateDebut || !dateFin) {
            return null;
        }
        if (new Date(dateFin) <= new Date(dateDebut)) {
            return { dateInvalide: true };
        }
        return null;
    };
    AddMissionComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.addMissionForm = new forms_1.FormGroup({
            nomMission: new forms_1.FormControl('', forms_1.Validators.required),
            descriptionMission: new forms_1.FormControl('', forms_1.Validators.required),
            dateDebutMission: new forms_1.FormControl('', forms_1.Validators.required),
            dateFinMission: new forms_1.FormControl('', forms_1.Validators.required),
            EtatMission: new forms_1.FormControl(false, forms_1.Validators.required),
            destination: new forms_1.FormControl('', forms_1.Validators.required),
            Plan: new forms_1.FormControl('', forms_1.Validators.required),
            product: new forms_1.FormControl('', forms_1.Validators.required),
            type: new forms_1.FormControl('', forms_1.Validators.required)
        }, { validators: this.dateValidator });
        this.id = this.activatedRoute.snapshot.params['id'];
        if (this.id) {
            this.ps.getmissionById(this.id).subscribe({
                next: function (data) {
                    _this.mission = data;
                    _this.addMissionForm.patchValue(_this.mission);
                }
            });
        }
    };
    AddMissionComponent.prototype.onSubmit = function () {
        var _this = this;
        if (this.addMissionForm.invalid) {
            this.addMissionForm.markAllAsTouched();
            console.log('❌ Formulaire invalide');
            return;
        }
        if (this.id) {
            this.ps.updatemission(this.addMissionForm.value, this.id).subscribe({
                next: function (data) {
                    console.log('Mission updated successfully', data);
                    _this.route.navigate(['/ListeM']);
                },
                error: function (error) { return console.log('Error updating Mission', error); },
                complete: function () { return console.log('update Mission operation completed'); }
            });
        }
        else {
            this.ps.addmission(this.addMissionForm.value).subscribe({
                next: function (data) {
                    console.log('Mission added successfully', data);
                    _this.route.navigate(['/ListeM']);
                },
                error: function (error) { return console.log('Error adding Mission', error); },
                complete: function () { return console.log('Add Mission operation completed'); }
            });
        }
    };
    AddMissionComponent = __decorate([
        core_1.Component({
            selector: 'app-add-mission',
            templateUrl: './add-mission.component.html',
            styleUrl: './add-mission.component.css'
        })
    ], AddMissionComponent);
    return AddMissionComponent;
}());
exports.AddMissionComponent = AddMissionComponent;
