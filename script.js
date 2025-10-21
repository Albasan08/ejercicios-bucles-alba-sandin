// Ejercicio 1 - Suma del 1 al 100
// Escribe un programa en JS que calcule la suma de todos los números enteros del 1 al 100. El resultado debe imprimirse en la consola.

let suma = 0;

for (let i = 1; i <= 100; i++) {
    console.log(suma += i);
};

// Ejercicio 2 - Números pares del 1 al 50
// Escribe un programa que imprima en consola todos los números comprendidos entre 1 y 50 (inclusive). Recuerda que un número es par si el resto de dividirlo por 2 es 0

for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i + " es par");
    } else {
        console.log(i + "es impar");
    }
};

// Ejercicio 3 - Tabla de multiplicar
// Pide al usuario un número mediante prompt(). Luego, imprime su tabla de multiplicar del 1 al 10.

// Ejercicio 4 - Cuenta regresiva
// Escribe un programa que imprima una cuenta regresiva desde 10 hasta 1. Cada número debe mostrarse en una línea diferente en la consola.

for (let i = 10; i >= 1; i--){
    console.log(i);
};

// Ejercicio 5 - Factorial de un número
// Pide al usuarip un número mediante prompt () y calcula su factorial. El factorial de un número entero positivo n(n!) es el producto de todos los enteros positivos desde 1 hasta n.
