import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ServiceService } from './service.service';
import { LoginRequest } from '../models/login-request';

describe('ServiceService', () => {
  let service: ServiceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(ServiceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should authenticate through the user API endpoint', () => {
    const loginRequest: LoginRequest = {
      email: 'test@example.com',
      password: '1234'
    };

    service.login(loginRequest).subscribe();

    const req = httpMock.expectOne('http://localhost:8077/api/user/login');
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
