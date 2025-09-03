export interface AIResponse {
  message: string
  codeExample?: string
  relatedTopics?: string[]
}

export const javaKnowledgeBase = {
  // Conceitos básicos
  variáveis: {
    message:
      "Em Java, variáveis são containers que armazenam dados. Você deve declarar o tipo da variável antes de usá-la.",
    codeExample: `// Declaração de variáveis
int idade = 25;
String nome = "João";
double salario = 2500.50;
boolean ativo = true;`,
    relatedTopics: ["tipos de dados", "declaração", "inicialização"],
  },

  tipos: {
    message:
      "Java possui tipos primitivos (int, double, boolean, char) e tipos de referência (String, Arrays, Objects).",
    codeExample: `// Tipos primitivos
int numero = 10;
double decimal = 3.14;
boolean verdadeiro = true;
char letra = 'A';

// Tipos de referência
String texto = "Hello World";
int[] numeros = {1, 2, 3, 4, 5};`,
    relatedTopics: ["primitivos", "referência", "arrays"],
  },

  classes: {
    message: "Classes são blueprints para criar objetos. Elas definem atributos e métodos que os objetos terão.",
    codeExample: `public class Pessoa {
    // Atributos
    private String nome;
    private int idade;
    
    // Construtor
    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }
    
    // Métodos
    public String getNome() {
        return nome;
    }
    
    public void setIdade(int idade) {
        this.idade = idade;
    }
}`,
    relatedTopics: ["objetos", "construtores", "encapsulamento"],
  },

  métodos: {
    message:
      "Métodos são blocos de código que executam uma tarefa específica. Podem receber parâmetros e retornar valores.",
    codeExample: `public class Calculadora {
    // Método que retorna um valor
    public int somar(int a, int b) {
        return a + b;
    }
    
    // Método void (não retorna valor)
    public void mostrarResultado(int resultado) {
        System.out.println("Resultado: " + resultado);
    }
    
    // Método estático
    public static double calcularArea(double raio) {
        return Math.PI * raio * raio;
    }
}`,
    relatedTopics: ["parâmetros", "retorno", "static"],
  },

  loops: {
    message: "Loops permitem repetir código. Java tem for, while e do-while.",
    codeExample: `// Loop for
for (int i = 0; i < 5; i++) {
    System.out.println("Número: " + i);
}

// Loop while
int contador = 0;
while (contador < 3) {
    System.out.println("Contador: " + contador);
    contador++;
}

// Enhanced for (for-each)
int[] numeros = {1, 2, 3, 4, 5};
for (int numero : numeros) {
    System.out.println(numero);
}`,
    relatedTopics: ["for", "while", "iteração"],
  },

  arrays: {
    message: "Arrays são estruturas que armazenam múltiplos valores do mesmo tipo em posições indexadas.",
    codeExample: `// Declaração e inicialização
int[] numeros = new int[5]; // Array de 5 posições
String[] nomes = {"Ana", "João", "Maria"}; // Array inicializado

// Acessando elementos
numeros[0] = 10; // Primeiro elemento
System.out.println(nomes[1]); // Imprime "João"

// Percorrendo array
for (int i = 0; i < numeros.length; i++) {
    System.out.println(numeros[i]);
}`,
    relatedTopics: ["índices", "length", "inicialização"],
  },

  herança: {
    message: "Herança permite que uma classe herde atributos e métodos de outra classe usando 'extends'.",
    codeExample: `// Classe pai
public class Animal {
    protected String nome;
    
    public void dormir() {
        System.out.println(nome + " está dormindo");
    }
}

// Classe filha
public class Cachorro extends Animal {
    public Cachorro(String nome) {
        this.nome = nome;
    }
    
    public void latir() {
        System.out.println(nome + " está latindo");
    }
}`,
    relatedTopics: ["extends", "super", "polimorfismo"],
  },

  polimorfismo: {
    message: "Polimorfismo permite que objetos de diferentes classes sejam tratados como objetos de uma classe comum.",
    codeExample: `// Classe base
abstract class Forma {
    abstract double calcularArea();
}

// Classes derivadas
class Circulo extends Forma {
    private double raio;
    
    public Circulo(double raio) {
        this.raio = raio;
    }
    
    @Override
    double calcularArea() {
        return Math.PI * raio * raio;
    }
}

class Retangulo extends Forma {
    private double largura, altura;
    
    public Retangulo(double largura, double altura) {
        this.largura = largura;
        this.altura = altura;
    }
    
    @Override
    double calcularArea() {
        return largura * altura;
    }
}

// Uso polimórfico
Forma[] formas = {new Circulo(5), new Retangulo(4, 6)};
for (Forma forma : formas) {
    System.out.println("Área: " + forma.calcularArea());
}`,
    relatedTopics: ["abstract", "override", "herança"],
  },
}

export const commonErrors = {
  NullPointerException: {
    message:
      "Erro comum quando você tenta usar um objeto que é null. Sempre verifique se o objeto não é null antes de usá-lo.",
    codeExample: `// Problema
String texto = null;
int tamanho = texto.length(); // NullPointerException!

// Solução
String texto = null;
if (texto != null) {
    int tamanho = texto.length();
} else {
    System.out.println("Texto é null");
}`,
    relatedTopics: ["null", "verificação", "defensive programming"],
  },

  ArrayIndexOutOfBoundsException: {
    message:
      "Erro quando você tenta acessar uma posição que não existe no array. Lembre-se que arrays começam no índice 0.",
    codeExample: `// Problema
int[] numeros = {1, 2, 3}; // índices 0, 1, 2
int valor = numeros[3]; // Erro! Não existe índice 3

// Solução
int[] numeros = {1, 2, 3};
if (index >= 0 && index < numeros.length) {
    int valor = numeros[index];
}`,
    relatedTopics: ["arrays", "índices", "bounds checking"],
  },

  "syntax error": {
    message:
      "Erros de sintaxe geralmente envolvem pontos e vírgulas esquecidos, chaves não fechadas ou palavras-chave incorretas.",
    codeExample: `// Problemas comuns
public class Exemplo {
    public static void main(String[] args) {
        System.out.println("Hello") // Faltou ponto e vírgula
        
        if (true) {
            System.out.println("OK");
        // Faltou fechar a chave }
    }
}

// Correto
public class Exemplo {
    public static void main(String[] args) {
        System.out.println("Hello");
        
        if (true) {
            System.out.println("OK");
        }
    }
}`,
    relatedTopics: ["sintaxe", "pontuação", "estrutura"],
  },
}

export function getAIResponse(userMessage: string): AIResponse {
  const message = userMessage.toLowerCase()

  // Verifica erros comuns primeiro
  for (const [error, response] of Object.entries(commonErrors)) {
    if (
      message.includes(error.toLowerCase()) ||
      message.includes("erro") ||
      message.includes("exception") ||
      message.includes("não funciona")
    ) {
      return response
    }
  }

  // Verifica conceitos na base de conhecimento
  for (const [concept, response] of Object.entries(javaKnowledgeBase)) {
    if (message.includes(concept) || response.relatedTopics?.some((topic) => message.includes(topic))) {
      return response
    }
  }

  // Respostas para perguntas gerais
  if (message.includes("como") && message.includes("começar")) {
    return {
      message:
        "Para começar com Java, recomendo estudar na seguinte ordem: variáveis e tipos de dados, estruturas condicionais (if/else), loops, arrays, métodos, classes e objetos. Pratique muito escrevendo código!",
      relatedTopics: ["fundamentos", "roadmap", "prática"],
    }
  }

  if (message.includes("diferença") && message.includes("class") && message.includes("object")) {
    return {
      message:
        "Uma classe é como um molde ou blueprint que define como um objeto deve ser. Um objeto é uma instância específica dessa classe. Por exemplo, 'Carro' é uma classe, mas 'meu Civic azul' é um objeto.",
      codeExample: `// Classe (molde)
class Carro {
    String cor;
    String modelo;
    
    void acelerar() {
        System.out.println("Acelerando...");
    }
}

// Objetos (instâncias)
Carro meuCarro = new Carro();
meuCarro.cor = "azul";
meuCarro.modelo = "Civic";

Carro outroCarro = new Carro();
outroCarro.cor = "vermelho";
outroCarro.modelo = "Corolla";`,
      relatedTopics: ["classes", "objetos", "instanciação"],
    }
  }

  // Resposta padrão
  return {
    message:
      "Interessante pergunta! Posso ajudar com conceitos como variáveis, classes, métodos, loops, arrays, herança, polimorfismo e muito mais. Tente ser mais específico sobre o que você gostaria de aprender!",
    relatedTopics: ["conceitos básicos", "programação orientada a objetos"],
  }
}

export const quickSuggestions = [
  "Como declarar variáveis em Java?",
  "Qual a diferença entre classe e objeto?",
  "Como usar loops for e while?",
  "O que é herança em Java?",
  "Como criar métodos?",
  "O que são arrays?",
  "Como tratar NullPointerException?",
  "O que é polimorfismo?",
]
