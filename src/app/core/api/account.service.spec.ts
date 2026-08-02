import { TestBed } from '@angular/core/testing';

import { AccountService } from './account.service';
import { getContasMock } from '../mock/account';

describe('AccountService', () => {
  let service: AccountService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccountService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load accounts from the mock api', () => {
    service.getContas().subscribe((contas) => {
      expect(contas).toEqual(getContasMock());
    });
  });

  it('should find an account by id', () => {
    service.getContaPorId('acc_002').subscribe((conta) => {
      expect(conta).toEqual(getContasMock()[1]);
    });
  });

  it('should return the principal account', () => {
    service.getContaPrincipal().subscribe((conta) => {
      expect(conta).toEqual(getContasMock()[0]);
    });
  });

  it('should return available balance for an account', () => {
    service.getSaldoDisponivel('acc_001').subscribe((saldoDisponivel) => {
      expect(saldoDisponivel).toBe(14150);
    });
  });
});
