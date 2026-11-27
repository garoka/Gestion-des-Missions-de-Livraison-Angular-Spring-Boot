"use strict";
exports.__esModule = true;
exports.cinUniqueValidator = exports.exactDigitsValidator = exports.lettersOnlyValidator = void 0;
var rxjs_1 = require("rxjs");
// Validateur : lettres uniquement (accents inclus, espaces et tirets autorisés pour noms composés)
function lettersOnlyValidator() {
    return function (control) {
        if (!control.value)
            return null;
        var valid = /^[a-zA-ZÀ-ÿ\s-]+$/.test(control.value);
        return valid ? null : { lettersOnly: true };
    };
}
exports.lettersOnlyValidator = lettersOnlyValidator;
// Validateur : exactement N chiffres
function exactDigitsValidator(length) {
    return function (control) {
        if (!control.value)
            return null;
        var valid = new RegExp("^\\d{" + length + "}$").test(control.value);
        return valid ? null : { exactDigits: { requiredLength: length } };
    };
}
exports.exactDigitsValidator = exactDigitsValidator;
// Validateur asynchrone : CIN déjà utilisé par un autre chauffeur
function cinUniqueValidator(checkCinFn, currentId) {
    return function (control) {
        if (!control.value)
            return rxjs_1.of(null);
        return checkCinFn(control.value).pipe(rxjs_1.map(function (exists) { return (exists ? { cinTaken: true } : null); }), rxjs_1.catchError(function () { return rxjs_1.of(null); }));
    };
}
exports.cinUniqueValidator = cinUniqueValidator;
