//El Strategy sirve para cambiar el comportamiento de un algoritmo en tiempo de ejecucion

// Estrategias (algoritmos)
class Suma {
  ejecutar(a, b) {
    return a + b;
  }
}

class Resta {
  ejecutar(a, b) {
    return a - b;
  }
}

class Multiplicacion {
  ejecutar(a, b) {
    return a * b;
  }
}

// Contexto (usa la estrategia que le pasemos)
class Calculadora {
  setEstrategia(estrategia) {
    this.estrategia = estrategia;
  }

  calcular(a, b) {
    return this.estrategia.ejecutar(a, b);
  }
}

// Uso
const calc = new Calculadora();

calc.setEstrategia(new Suma());
console.log("Suma:", calc.calcular(5, 3)); // 8

calc.setEstrategia(new Resta());
console.log("Resta:", calc.calcular(5, 3)); // 2

calc.setEstrategia(new Multiplicacion());
console.log("Multiplicacion:", calc.calcular(5, 3)); // 15

//La ventaja: no cambiamos la clase Calculadora, solo vamos cambiando la estrategia.