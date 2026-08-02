import { TestBed } from '@angular/core/testing';

import { TransactionService } from './transaction.service';
import { getMovimentacaoMocks } from '../mock/transation';

describe('TransactionService', () => {
  let service: TransactionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransactionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load transactions from the mock api', () => {
    service.getMovimentacoes().subscribe((movimentacoes) => {
      expect(movimentacoes).toEqual(getMovimentacaoMocks());
    });
  });
});
