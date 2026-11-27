"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AddMatriculeComponent = void 0;
var core_1 = require("@angular/core");
var forms_1 = require("@angular/forms");
var AddMatriculeComponent = /** @class */ (function () {
    function AddMatriculeComponent(ps, route, activatedRoute) {
        this.ps = ps;
        this.route = route;
        this.activatedRoute = activatedRoute;
    }
    AddMatriculeComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.addMatriculeForm = new forms_1.FormGroup({
            matricule: new forms_1.FormControl('', forms_1.Validators.required),
            CodeSerie: new forms_1.FormControl('', forms_1.Validators.required)
        });
        this.id = this.activatedRoute.snapshot.params['id'];
        if (this.id) {
            //2 - appel au service pour recuperer le produit
            this.ps.getMatriculeById(this.id).subscribe({
                next: function (data) {
                    //2- recuperation du produit
                    _this.Matricule = data;
                    //3- remplissage du formulaire
                    _this.addMatriculeForm.patchValue(_this.Matricule);
                }
            });
        }
    };
    AddMatriculeComponent.prototype.onSubmit = function () {
        var _this = this;
        if (this.id) {
            this.ps.updateMatricule(this.addMatriculeForm.value, this.id).subscribe({
                next: function (data) {
                    console.log("Matricule updated successfully", data),
                        _this.route.navigate(['/Liste']);
                },
                error: function (error) { return console.log("Error updating Matricule", error); },
                complete: function () { return console.log("update Matricule operation completed"); }
            });
        }
        this.ps.addMatricule(this.addMatriculeForm.value).subscribe({
            next: function (data) {
                console.log("Matricule added successfully", data),
                    _this.route.navigate(['/ListeMAt']);
            },
            error: function (error) { return console.log("Error adding Matricule", error); },
            complete: function () { return console.log("Add Matricule operation completed"); }
        });
    };
    AddMatriculeComponent = __decorate([
        core_1.Component({
            selector: 'app-add-matricule',
            templateUrl: './add-matricule.component.html',
            styleUrl: './add-matricule.component.css'
        })
    ], AddMatriculeComponent);
    return AddMatriculeComponent;
}());
exports.AddMatriculeComponent = AddMatriculeComponent;
