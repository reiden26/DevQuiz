import { Question } from '@/types';

export const pythonQuestions: Question[] = [
  // BEGINNER (8 preguntas)
  {
    id: 'py_001',
    category: 'python',
    difficulty: 'beginner',
    question: '¿Qué función se usa para obtener la longitud de una lista en Python?',
    code: `mi_lista = [1, 2, 3, 4, 5]
print(____(mi_lista))`,
    options: ['size()', 'length()', 'len()', 'count()'],
    correctIndex: 2,
    explanation: 'La función len() es la forma estándar de obtener la longitud de objetos en Python. Funciona con listas, strings, diccionarios, tuplas, sets y otros objetos que implementen __len__.',
    tags: ['builtins', 'lists', 'basics'],
    timeLimit: 45,
  },
  {
    id: 'py_002',
    category: 'python',
    difficulty: 'beginner',
    question: '¿Cuál es el resultado de `3 * "ab"` en Python?',
    options: ['"ababab"', '"3ab"', 'Error', '"abab"'],
    correctIndex: 0,
    explanation: 'El operador * con un string y un número entero repite el string esa cantidad de veces. "ab" * 3 produce "ababab". Es una forma conveniente de repetir strings.',
    tags: ['strings', 'operators', 'basics'],
    timeLimit: 45,
  },
  {
    id: 'py_003',
    category: 'python',
    difficulty: 'beginner',
    question: '¿Cómo se define una función en Python?',
    code: `____ saludar():
    print("Hola")`,
    options: ['function', 'def', 'define', 'func'],
    correctIndex: 1,
    explanation: 'La palabra clave def se usa para definir funciones en Python. Debe ir seguida del nombre de la función, paréntesis opcionales con parámetros y dos puntos.',
    tags: ['functions', 'syntax', 'basics'],
    timeLimit: 45,
  },
  {
    id: 'py_004',
    category: 'python',
    difficulty: 'beginner',
    question: '¿Qué tipo de dato es el resultado de `type(42)`?',
    options: ['int', 'float', 'str', 'number'],
    correctIndex: 0,
    explanation: 'En Python 3, 42 es de tipo int (entero). A diferencia de Python 2, no existe el tipo long separado; los enteros tienen precisión arbitraria automáticamente.',
    tags: ['types', 'integers', 'basics'],
    timeLimit: 45,
  },
  {
    id: 'py_005',
    category: 'python',
    difficulty: 'beginner',
    question: '¿Cómo se convierte un string a entero en Python?',
    code: `numero = ____("42")`,
    options: ['toInt()', 'parseInt()', 'int()', 'Integer()'],
    correctIndex: 2,
    explanation: 'La función int() convierte un string a entero. También puede convertir floats a enteros (trunca decimales) y acepta un segundo parámetro para base numérica.',
    tags: ['type-conversion', 'int', 'basics'],
    timeLimit: 45,
  },
  {
    id: 'py_006',
    category: 'python',
    difficulty: 'beginner',
    question: '¿Cuál es la sintaxis correcta para un condicional if-else?',
    code: `x = 10
____ x > 5:
    print("Mayor")
____:
    print("Menor")`,
    options: ['if / else', 'if / elif', 'when / otherwise', 'if / otherwise'],
    correctIndex: 0,
    explanation: 'Python usa if/elif/else para condicionales. Requiere dos puntos al final de cada condición y la indentación define los bloques (no hay llaves ni begin/end).',
    tags: ['conditionals', 'if', 'syntax'],
    timeLimit: 45,
  },
  {
    id: 'py_007',
    category: 'python',
    difficulty: 'beginner',
    question: '¿Qué método agrega un elemento al final de una lista?',
    code: `mi_lista = [1, 2]
mi_lista.____(3)
print(mi_lista)  # [1, 2, 3]`,
    options: ['add()', 'append()', 'push()', 'insert()'],
    correctIndex: 1,
    explanation: 'append() agrega un elemento al final de la lista. insert() permite posición específica, extend() agrega elementos de otra lista, y add() es para sets, no listas.',
    tags: ['lists', 'methods', 'basics'],
    timeLimit: 45,
  },
  {
    id: 'py_008',
    category: 'python',
    difficulty: 'beginner',
    question: '¿Qué hace el operador `//` en Python?',
    code: `resultado = 17 // 5
print(resultado)  # ?`,
    options: ['División exacta', 'División entera (floor division)', 'Módulo', 'Exponente'],
    correctIndex: 1,
    explanation: '// es floor division (división entera). Retorna el cociente sin decimales, redondeando hacia abajo. 17 // 5 = 3. Diferente de / que retorna float (3.4).',
    tags: ['operators', 'arithmetic', 'basics'],
    timeLimit: 45,
  },

  // EASY (8 preguntas)
  {
    id: 'py_009',
    category: 'python',
    difficulty: 'easy',
    question: '¿Qué son las list comprehensions en Python?',
    code: `cuadrados = [x**2 for x in range(5)]`,
    options: ['Una forma compacta de crear listas', 'Un tipo de bucle especial', 'Una función built-in', 'Un módulo de la stdlib'],
    correctIndex: 0,
    explanation: 'Las list comprehensions son una sintaxis concisa para crear listas a partir de iterables. Más eficiente que usar un bucle for con append(). También existen dict, set y generator comprehensions.',
    tags: ['comprehensions', 'lists', 'syntax'],
    timeLimit: 30,
  },
  {
    id: 'py_010',
    category: 'python',
    difficulty: 'easy',
    question: '¿Cuál es la diferencia entre tuplas y listas?',
    options: ['Las tuplas son inmutables', 'Las listas son más rápidas', 'No hay diferencia', 'Las tuplas solo aceptan números'],
    correctIndex: 0,
    explanation: 'Las tuplas son inmutables (no se pueden modificar después de crearlas), mientras que las listas son mutables. Las tuplas ocupan menos memoria y pueden usarse como keys en diccionarios.',
    tags: ['tuples', 'lists', 'data-structures'],
    timeLimit: 30,
  },
  {
    id: 'py_011',
    category: 'python',
    difficulty: 'easy',
    question: '¿Qué hace el método `get()` en un diccionario?',
    code: `d = {'a': 1}
print(d.get('b', 'default'))`,
    options: ['Lanza KeyError', 'Retorna None', 'Retorna el valor por defecto', 'Crea la key'],
    correctIndex: 2,
    explanation: 'dict.get(key, default) retorna el valor de la key o el valor por defecto si no existe. No lanza KeyError, a diferencia de d[key] cuando la key no existe.',
    tags: ['dictionaries', 'methods', 'basics'],
    timeLimit: 30,
  },
  {
    id: 'py_012',
    category: 'python',
    difficulty: 'easy',
    question: '¿Qué es un decorador en Python?',
    options: ['Una función que modifica otra función', 'Un patrón de diseño UI', 'Un tipo de clase especial', 'Una sintaxis de import'],
    correctIndex: 0,
    explanation: 'Un decorador es una función que toma otra función como argumento, añade funcionalidad, y retorna la función modificada. Se aplica con @decorator_name arriba de la definición.',
    tags: ['decorators', 'functions', 'metaprogramming'],
    timeLimit: 30,
  },
  {
    id: 'py_013',
    category: 'python',
    difficulty: 'easy',
    question: '¿Cuál es el propósito de `if __name__ == "__main__":`?',
    options: ['Definir el punto de entrada', 'Verificar el nombre del archivo', 'Crear un módulo', 'Definir una clase main'],
    correctIndex: 0,
    explanation: 'Este idiom permite código que solo se ejecuta cuando el archivo se ejecuta directamente, no cuando se importa como módulo. __name__ es "__main__" solo en el archivo ejecutado.',
    tags: ['main', 'modules', 'best-practices'],
    timeLimit: 30,
  },
  {
    id: 'py_014',
    category: 'python',
    difficulty: 'easy',
    question: '¿Qué hace `*args` en una definición de función?',
    code: `def funcion(*args):
    print(args)`,
    options: ['Recibe argumentos posicionales como tupla', 'Recibe argumentos como diccionario', 'Define args como requerido', 'Crea una lista de argumentos'],
    correctIndex: 0,
    explanation: '*args captura argumentos posicionales adicionales como una tupla. El nombre "args" es convención, el asterisco es la sintaxis. Útil para funciones con número variable de argumentos.',
    tags: ['args', 'functions', 'unpacking'],
    timeLimit: 30,
  },
  {
    id: 'py_015',
    category: 'python',
    difficulty: 'easy',
    question: '¿Qué retorna `range(5)` en Python 3?',
    options: ['Una lista [0,1,2,3,4]', 'Un objeto range', 'Un generador', 'Una tupla'],
    correctIndex: 1,
    explanation: 'En Python 3, range() retorna un objeto range (lazy sequence), no una lista. Es más eficiente en memoria que range() de Python 2 que retornaba lista. Usar list(range(5)) para convertir.',
    tags: ['range', 'builtins', 'python2-vs-3'],
    timeLimit: 30,
  },
  {
    id: 'py_016',
    category: 'python',
    difficulty: 'easy',
    question: '¿Qué hace el método `__init__` en una clase?',
    options: ['Es el constructor de la clase', 'Destruye la instancia', 'Inicializa el módulo', 'Define métodos estáticos'],
    correctIndex: 0,
    explanation: '__init__ es el método constructor que se ejecuta automáticamente al crear una instancia. Recibe self como primer parámetro y se usa para inicializar atributos de la instancia.',
    tags: ['classes', 'oop', 'init'],
    timeLimit: 30,
  },

  // MEDIUM (8 preguntas)
  {
    id: 'py_017',
    category: 'python',
    difficulty: 'medium',
    question: '¿Qué es un generador en Python?',
    code: `def contador():
    for i in range(3):
        yield i`,
    options: ['Una función que retorna un iterable perezosamente', 'Un bucle infinito', 'Un tipo de lista', 'Un decorador especial'],
    correctIndex: 0,
    explanation: 'Los generadores usan yield para producir valores uno a la vez, pausando su ejecución entre llamadas. Son más eficientes en memoria que listas para grandes datasets.',
    tags: ['generators', 'yield', 'iterators'],
    timeLimit: 20,
  },
  {
    id: 'py_018',
    category: 'python',
    difficulty: 'medium',
    question: '¿Qué hace `zip()` en Python?',
    code: `nombres = ['Ana', 'Luis']
edades = [25, 30]
for nombre, edad in zip(nombres, edades):
    print(nombre, edad)`,
    options: ['Combina iterables elemento a elemento', 'Comprime archivos', 'Ordena listas', 'Une strings'],
    correctIndex: 0,
    explanation: 'zip() agrega elementos de múltiples iterables en tuplas, parando en el más corto. Útil para iterar sobre múltiples listas en paralelo. zip(*iterable) hace el proceso inverso (unzip).',
    tags: ['zip', 'builtins', 'iteration'],
    timeLimit: 20,
  },
  {
    id: 'py_019',
    category: 'python',
    difficulty: 'medium',
    question: '¿Qué es el Global Interpreter Lock (GIL)?',
    options: ['Un mutex que previene múltiples threads nativos', 'Una función de seguridad', 'Un tipo de lock para archivos', 'Un decorador de threads'],
    correctIndex: 0,
    explanation: 'El GIL permite solo un thread de Python ejecutándose a la vez, incluso en CPUs multi-core. Afecta threads CPU-bound. Para paralelismo verdadero usar multiprocessing o asyncio.',
    tags: ['gil', 'threading', 'concurrency', 'internals'],
    timeLimit: 20,
  },
  {
    id: 'py_020',
    category: 'python',
    difficulty: 'medium',
    question: '¿Cuál es la diferencia entre `is` y `==`?',
    code: `a = [1, 2]
b = [1, 2]
print(a == b)  # ?
print(a is b)  # ?`,
    options: ['Ambos True', 'True, False', 'False, True', 'Ambos False'],
    correctIndex: 1,
    explanation: '== compara valores (igualdad), is compara identidad (misma dirección de memoria). Dos listas idénticas son == pero no is. Usar is para None, True, False y singletons.',
    tags: ['operators', 'is', 'equality', 'identity'],
    timeLimit: 20,
  },
  {
    id: 'py_021',
    category: 'python',
    difficulty: 'medium',
    question: '¿Qué son las f-strings (formatted string literals)?',
    code: `nombre = "Mundo"
mensaje = f"Hola, {nombre.upper()}!"`,
    options: ['Strings con formato en tiempo de ejecución', 'Strings raw', 'Strings multilinea', 'Strings Unicode'],
    correctIndex: 0,
    explanation: 'f-strings (Python 3.6+) permiten expresiones embebidas dentro de strings con {}. Son más rápidas y legibles que .format() o % formatting. Pueden incluir cualquier expresión Python.',
    tags: ['f-strings', 'formatting', 'strings'],
    timeLimit: 20,
  },
  {
    id: 'py_022',
    category: 'python',
    difficulty: 'medium',
    question: '¿Qué hace `functools.wraps`?',
    code: `from functools import wraps

def mi_decorador(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper`,
    options: ['Preserva metadatos de la función original', 'Envuelve la función en un try-except', 'Crea una copia de la función', 'Mide tiempo de ejecución'],
    correctIndex: 0,
    explanation: '@wraps copia atributos como __name__, __doc__, __module__ de la función original al wrapper. Sin esto, la función decorada perdería su docstring y nombre, dificultando debugging.',
    tags: ['functools', 'decorators', 'wraps'],
    timeLimit: 20,
  },
  {
    id: 'py_023',
    category: 'python',
    difficulty: 'medium',
    question: '¿Qué es el context manager `with` statement?',
    code: `with open('file.txt') as f:
    data = f.read()`,
    options: ['Una forma de manejar recursos con cleanup automático', 'Un bucle especial', 'Un condicional', 'Un tipo de función'],
    correctIndex: 0,
    explanation: 'El context manager (with) garantiza que __exit__ se ejecute al salir, haciendo cleanup como cerrar archivos. Funciona con objetos que implementan __enter__ y __exit__ o @contextmanager.',
    tags: ['context-managers', 'with', 'resources'],
    timeLimit: 20,
  },
  {
    id: 'py_024',
    category: 'python',
    difficulty: 'medium',
    question: '¿Qué retorna `map()` en Python 3?',
    code: `dobles = map(lambda x: x*2, [1, 2, 3])`,
    options: ['Una lista', 'Un objeto map (iterador)', 'Una tupla', 'Un generador'],
    correctIndex: 1,
    explanation: 'En Python 3, map() retorna un objeto map (iterador lazy), no una lista. Para obtener la lista: list(map(...)). Similar a filter() y zip() que también retornan iteradores en Python 3.',
    tags: ['map', 'builtins', 'functional'],
    timeLimit: 20,
  },

  // HARD (6 preguntas)
  {
    id: 'py_025',
    category: 'python',
    difficulty: 'hard',
    question: '¿Qué son los metaclasses en Python?',
    options: ['Clases que crean clases', 'Clases abstractas', 'Clases de métodos estáticos', 'Clases decoradoras'],
    correctIndex: 0,
    explanation: 'Las metaclasses son clases de clases. type es la metaclass por defecto. Al heredar de type, puedes controlar cómo se crean las clases (no instancias). Úsese con `class MyClass(metaclass=MyMeta)`.',
    tags: ['metaclasses', 'oop', 'advanced'],
    timeLimit: 15,
  },
  {
    id: 'py_026',
    category: 'python',
    difficulty: 'hard',
    question: '¿Qué hace `__slots__` en una clase?',
    code: `class Punto:
    __slots__ = ['x', 'y']
    def __init__(self, x, y):
        self.x = x
        self.y = y`,
    options: ['Optimiza memoria predefiniendo atributos', 'Crea propiedades privadas', 'Define métodos mágicos', 'Restringe herencia'],
    correctIndex: 0,
    explanation: '__slots__ reemplaza __dict__, reduciendo uso de memoria ~50% y acelerando acceso a atributos. Previene crear atributos dinámicos no listados. Las instancias no tienen diccionario propio.',
    tags: ['slots', 'memory', 'optimization', 'oop'],
    timeLimit: 15,
  },
  {
    id: 'py_027',
    category: 'python',
    difficulty: 'hard',
    question: '¿Cuál es el output de este código con closures?',
    code: `funcs = []
for i in range(3):
    funcs.append(lambda: i)
print([f() for f in funcs])`,
    options: ['[0, 1, 2]', '[2, 2, 2]', 'Error', '[None, None, None]'],
    correctIndex: 1,
    explanation: 'Las lambdas capturan la variable i, no su valor. Al ejecutar, todas ven i=2 (último valor del loop). Solución: lambda i=i: i para capturar por valor. Late binding de closures.',
    tags: ['closures', 'lambda', 'late-binding', 'gotchas'],
    timeLimit: 15,
  },
  {
    id: 'py_028',
    category: 'python',
    difficulty: 'hard',
    question: '¿Qué son los descriptors en Python?',
    options: ['Protocolo de acceso a atributos', 'Clases abstractas', 'Tipos de datos', 'Decoradores de clase'],
    correctIndex: 0,
    explanation: 'Los descriptors implementan __get__, __set__, o __delete__ y controlan acceso a atributos. property, classmethod, staticmethod son descriptors built-in. Son la base del sistema de atributos de Python.',
    tags: ['descriptors', 'protocol', 'attributes'],
    timeLimit: 15,
  },
  {
    id: 'py_029',
    category: 'python',
    difficulty: 'hard',
    question: '¿Cómo funciona el MRO (Method Resolution Order)?',
    code: `class A: pass
class B(A): pass
class C(A): pass
class D(B, C): pass
print(D.__mro__)`,
    options: ['D-B-C-A-object', 'D-B-A-C-object', 'D-C-B-A-object', 'D-A-B-C-object'],
    correctIndex: 0,
    explanation: 'Python usa C3 linearization para MRO. Busca en profundidad respetando orden de herencia. super() sigue el MRO. type(D).__mro__ o D.mro() para ver el orden. Evita el diamante problem de herencia múltiple.',
    tags: ['mro', 'inheritance', 'super', 'diamond-problem'],
    timeLimit: 15,
  },
  {
    id: 'py_030',
    category: 'python',
    difficulty: 'hard',
    question: '¿Qué es el garbage collector de ciclos en Python?',
    options: ['gc module que detecta referencias circulares', 'Reference counting', 'Malloc', 'Generational GC como Java'],
    correctIndex: 0,
    explanation: 'Python usa reference counting + cyclic GC (gc module). El cyclic GC detecta referencias circulares (objetos que se referencian mutuamente) que reference counting no puede liberar. Configurable con gc.set_threshold().',
    tags: ['gc', 'garbage-collection', 'memory-management'],
    timeLimit: 15,
  },

  // EXPERT (5 preguntas)
  {
    id: 'py_031',
    category: 'python',
    difficulty: 'expert',
    question: '¿Cómo funciona asyncio internamente?',
    code: `import asyncio
async def main():
    await asyncio.sleep(1)
    print('done')`,
    options: ['Event loop con coroutines y futures', 'Threads nativos', 'Procesos paralelos', 'Callback hell'],
    correctIndex: 0,
    explanation: 'asyncio usa un event loop que maneja coroutines (async def) basadas en generadores reescritos (PEP 492). await suspende ejecución retornando control al loop. Single-threaded concurrency cooperativo con I/O multiplexing.',
    tags: ['asyncio', 'event-loop', 'coroutines', 'internals'],
    timeLimit: 10,
  },
  {
    id: 'py_032',
    category: 'python',
    difficulty: 'expert',
    question: '¿Qué hace `sys.settrace`?',
    options: ['Configura función de tracing para debugging', 'Mide performance', 'Modifica bytecode', 'Intercepta signals'],
    correctIndex: 0,
    explanation: 'settrace permite registrar una función que se llama en cada linea/función. Usado por pdb, coverage.py, profilers. Implementa debugging mediante sys.call_tracing.',
    tags: ['settrace', 'debugging', 'sys', 'internals'],
    timeLimit: 10,
  },
  {
    id: 'py_033',
    category: 'python',
    difficulty: 'expert',
    question: '¿Cómo implementar un context manager como función?',
    code: `from contextlib import contextmanager

@contextmanager
def managed_resource():
    print("acquire")
    yield
    print("release")`,
    options: ['@contextmanager decorador con yield', 'Crear clase con __enter__/__exit__', 'Usar with statement', 'Definir __context__'],
    correctIndex: 0,
    explanation: '@contextmanager convierte un generador con yield en context manager. Código antes del yield = __enter__, después = __exit__. Alternativa más simple a escribir clase con __enter__/__exit__.',
    tags: ['contextmanager', 'contextlib', 'decorators'],
    timeLimit: 10,
  },
  {
    id: 'py_034',
    category: 'python',
    difficulty: 'expert',
    question: '¿Qué es el buffer protocol en Python?',
    options: ['Protocolo para acceso directo a memoria de objetos', 'Protocolo de red', 'Buffer de I/O', 'Memoryview exclusive'],
    correctIndex: 0,
    explanation: 'El buffer protocol (PEP 3118) permite compartir memoria entre objetos sin copia. bytes, bytearray, array.array, numpy lo implementan. memoryview es la interfaz Python expuesta. Crítico para performance numérica.',
    tags: ['buffer-protocol', 'memoryview', 'pep3118', 'performance'],
    timeLimit: 10,
  },
  {
    id: 'py_035',
    category: 'python',
    difficulty: 'expert',
    question: '¿Qué hace `ctypes.pythonapi`?',
    options: ['Expone C API de Python para FFI', 'Crea extensiones C', 'Maneja memoria nativa', 'Interface con Cython'],
    correctIndex: 0,
    explanation: 'ctypes.pythonapi permite llamar directamente la C API de Python (Py_DECREF, Py_INCREF, etc). Útil para low-level manipulation desde Python puro. Requiere entender refcounting y estructuras C de Python.',
    tags: ['ctypes', 'pythonapi', 'ffi', 'c-api'],
    timeLimit: 10,
  },
];
