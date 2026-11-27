"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AddChauffeurComponent = void 0;
var core_1 = require("@angular/core");
var forms_1 = require("@angular/forms");
var custom_validators_1 = require("../../Validator/custom-validators");
var AddChauffeurComponent = /** @class */ (function () {
    function AddChauffeurComponent(ps, route, activatedRoute) {
        this.ps = ps;
        this.route = route;
        this.activatedRoute = activatedRoute;
    }
    AddChauffeurComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.addChauffeurForm = new forms_1.FormGroup({
            nomChauffeur: new forms_1.FormControl('', [forms_1.Validators.required, custom_validators_1.lettersOnlyValidator()]),
            prenomChauffeur: new forms_1.FormControl('', [forms_1.Validators.required, custom_validators_1.lettersOnlyValidator()]),
            Cin: new forms_1.FormControl('', [forms_1.Validators.required, custom_validators_1.exactDigitsValidator(8)], [custom_validators_1.cinUniqueValidator(function (cin) { return _this.ps.checkCinExists(cin); }, this.id)]),
            NumeroTelephone: new forms_1.FormControl('', [forms_1.Validators.required, custom_validators_1.exactDigitsValidator(8)])
        });
        this.id = this.activatedRoute.snapshot.params['id'];
        if (this.id) {
            this.ps.getChauffeurById(this.id).subscribe({
                next: function (data) {
                    _this.Chauffeur = data;
                    _this.addChauffeurForm.patchValue(_this.Chauffeur);
                }
            });
        }
    };
    AddChauffeurComponent.prototype.onSubmit = function () {
        var _this = this;
        if (this.id) {
            this.ps.updateChauffeur(this.addChauffeurForm.value, this.id).subscribe({
                next: function (data) {
                    console.log("Chauffeur updated successfully", data),
                        _this.route.navigate(['/Liste']);
                },
                error: function (error) { return console.log("Error updating Chauffeur", error); },
                complete: function () { return console.log("update Chauffeur operation completed"); }
            });
        }
        this.ps.addChauffeur(this.addChauffeurForm.value).subscribe({
            next: function (data) {
                console.log("Chauffeur added successfully", data),
                    _this.route.navigate(['/ListeCh']);
            },
            error: function (error) { return console.log("Error adding Chauffeur", error); },
            complete: function () { return console.log("Add Chauffeur operation completed"); }
        });
    };
    AddChauffeurComponent = __decorate([
        core_1.Component({
            selector: 'app-add-chauffeur',
            templateUrl: './add-chauffeur.component.html',
            styleUrl: './add-chauffeur.component.css'
        })
    ], AddChauffeurComponent);
    return AddChauffeurComponent;
}());
exports.AddChauffeurComponent = AddChauffeurComponent;
