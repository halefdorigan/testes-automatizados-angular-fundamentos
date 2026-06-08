import {
  ComponentFixture,
  ComponentFixtureAutoDetect,
  TestBed,
} from '@angular/core/testing';

import { LikeWidgetComponent } from './like-widget.component';
import { LikeWidgetModule } from './like-widget.module';

describe(LikeWidgetComponent.name, () => {
  let fixture: ComponentFixture<LikeWidgetComponent> = null; //A fixture é um wrapper que possui a instância do componente e outros métodos utilitários
  let component: LikeWidgetComponent = null;
  beforeEach(async () => {
    //Isso não funciona pois o angular cuida da instanciação dos módulos/serviços necessários
    //component = new LikeWidgetComponent(new UniqueIdService());

    //Cria um módulo para o teste, pois tudo no angular deve estar vinculado a um módulo, e com um teste não é diferente;
    //Antes de cada teste, quero um módulo novo, devido a atomicidade de cada teste
    await TestBed.configureTestingModule({
      //declarations: [LikeWidgetComponent],
      //imports: [FontAwesomeModule],
      //providers: [UniqueIdService],
      imports: [LikeWidgetModule], // Economiza declarações permitindo flexibilidade. A forma acima é mais recomendada quando tudo está sendo criado do zero (test first)
      //providers: [{ provide: ComponentFixtureAutoDetect, useValue: true }], // Define a auto detecção de mudanças. NÃO RECOMENDADO
    }).compileComponents(); //compileComponent retorna uma promise. Só depois da compilação do componente os testes serão executados;

    fixture = TestBed.createComponent(LikeWidgetComponent); // Não é retornado o componente, e sim uma fixture
    component = fixture.componentInstance;

    //fixture.detectChanges(); Não recomendado pois pode trazer problemas; O que precisar ser passado via input properties não será atribuido pois o ciclo de vida foi executado
  });

  it(`Should create component`, () => {
    expect(component).toBeTruthy();
  });

  it(`Should auto-generate ID during ngOnInit when (@Input id) input property is not assigned`, () => {
    fixture.detectChanges();

    expect(component.id).toBeTruthy(); // Por padrão, em ambiente de teste, o changeDetection deve ser triggado manualmente. Este teste falhará caso o detectChanges() não seja chamado
  });

  it(`Should not auto-generate ID during ngOnInit when (@Input id) input property is assigned`, () => {
    // O dev é responsável por iniciar o ciclo de vida do componente. Há uma forma automatica, mas não é recomendada

    const someId = 'someId';

    component.id = someId;

    fixture.detectChanges();

    expect(component.id).toBe(someId);
  });

  /* it(`#${LikeWidgetComponent.prototype.like.name} should trigger emission when called`, (done) => {
    fixture.detectChanges();

    //Um event emitter por baixo dos panos é um observable
    component.liked.subscribe(() => {
      expect(true).toBeTrue();
      done(); // Avisa se o teste falhou o não. Utilizado amplamente para testes assincronos. Se não for chamado, o timeout interno do karma gera erro
    });

    component.like();
  }); */

  it(`#${LikeWidgetComponent.prototype.like.name} should trigger emission (@Output liked) when called`, () => {
    // Um spy possui a função emit e o substitui. no meio do campo tem o spy indicando que o método emit foi chamado
    spyOn(component.liked, 'emit');

    fixture.detectChanges();

    component.like();

    //Utilizando o jasmine para saber se o metodo da output method foi chamado
    expect(component.liked.emit).toHaveBeenCalled();
  });
});
