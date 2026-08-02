import { TestBed } from '@angular/core/testing';

import { StatementService } from './statement.service';
import { extratosMock } from '../mock/statement';

describe('StatementService', () => {
  let service: StatementService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StatementService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load statements from the mock api', () => {
    service.getExtratos().subscribe((extratos) => {
      expect(extratos).toEqual(extratosMock);
    });
  });

  it('should find a statement by id', () => {
    service.getExtratoPorId('stmt_002').subscribe((extrato) => {
      expect(extrato).toEqual(extratosMock[1]);
    });
  });

  it('should list statements for an account', () => {
    service.getExtratosPorConta('acc_001').subscribe((extratos) => {
      expect(extratos).toEqual([extratosMock[0]]);
    });
  });
});
