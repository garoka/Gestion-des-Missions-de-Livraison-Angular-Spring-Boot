"use strict";
exports.__esModule = true;
var testing_1 = require("@angular/core/testing");
var testing_2 = require("@angular/common/http/testing");
var service_service_1 = require("./service.service");
describe('ServiceService', function () {
    var service;
    var httpMock;
    beforeEach(function () {
        testing_1.TestBed.configureTestingModule({
            imports: [testing_2.HttpClientTestingModule]
        });
        service = testing_1.TestBed.inject(service_service_1.ServiceService);
        httpMock = testing_1.TestBed.inject(testing_2.HttpTestingController);
    });
    afterEach(function () {
        httpMock.verify();
    });
    it('should be created', function () {
        expect(service).toBeTruthy();
    });
    it('should authenticate through the user API endpoint', function () {
        var loginRequest = {
            email: 'test@example.com',
            password: '1234'
        };
        service.login(loginRequest).subscribe();
        var req = httpMock.expectOne('http://localhost:8077/api/user/login');
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual(loginRequest);
        req.flush({
            idUser: 1,
            nomUser: 'Test',
            emailUser: 'test@example.com',
            numeroTelephone: '0600000000',
            passwordUser: '1234'
        });
    });
});
