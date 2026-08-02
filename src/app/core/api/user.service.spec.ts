import { TestBed } from '@angular/core/testing';

import { UserService } from './user.service';
import { getUsuariosMock } from '../mock/user';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load users from the mock api', () => {
    service.getUsuarios().subscribe((usuarios) => {
      expect(usuarios).toEqual(getUsuariosMock());
    });
  });
});
