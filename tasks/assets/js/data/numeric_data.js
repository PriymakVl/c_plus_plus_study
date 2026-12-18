const lessonData = {
    title: "Практические задачи на C++",
    topic: "Численные алгоритмы (<numeric>)",
    footer: "Интерактивные задачи по C++",
    tasks: [
      {
        id: "task1",
        title: "Задача 1. Сумма и произведение элементов вектора",
        conditions: [
          "Создайте <code>std::vector&lt;int&gt;</code> из нескольких целых чисел (например, <code>{2, 3, 4, 5}</code>).",
          "С помощью функции <code>std::accumulate</code> из заголовочного файла <code>&lt;numeric&gt;</code> вычислите сумму всех элементов вектора.",
          "Вычислите произведение всех элементов, передав в <code>std::accumulate</code> начальное значение <code>1</code> и функциональный объект <code>std::multiplies&lt;int&gt;()</code> (из <code>&lt;functional&gt;</code>).",
          "Выведите сумму и произведение в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <numeric>
#include <functional>

int main() {
    std::vector<int> numbers = {2, 3, 4, 5};

    int sum = std::accumulate(numbers.begin(), numbers.end(), 0);
    int product = std::accumulate(numbers.begin(), numbers.end(), 1, std::multiplies<int>());

    std::cout << "Сумма: " << sum << std::endl;
    std::cout << "Произведение: " << product << std::endl;

    return 0;
}`
      },
      {
        id: "task2",
        title: "Задача 2. Заполнение последовательными значениями (std::iota)",
        conditions: [
          "Создайте вектор целых чисел <code>std::vector&lt;int&gt;</code> размером <code>10</code> элементов.",
          "Заполните его последовательными числами, начиная с <code>100</code>, используя алгоритм <code>std::iota</code>.",
          "Выведите полученный вектор в консоль через пробел."
        ],
        solution: `#include <iostream>
#include <vector>
#include <numeric>

int main() {
    std::vector<int> sequence(10);

    std::iota(sequence.begin(), sequence.end(), 100);

    std::cout << "Последовательность: ";
    for (int num : sequence) {
        std::cout << num << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task3",
        title: "Задача 3. Скалярное произведение векторов (std::inner_product)",
        conditions: [
          "Задайте два вектора целых чисел одинаковой длины: <code>a = {1, 2, 3}</code> и <code>b = {4, 5, 6}</code>.",
          "С помощью функции <code>std::inner_product</code> вычислите их скалярное произведение ($1 \cdot 4 + 2 \cdot 5 + 3 \cdot 6$).",
          "Выведите результат в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <numeric>

int main() {
    std::vector<int> a = {1, 2, 3};
    std::vector<int> b = {4, 5, 6};

    int dotProduct = std::inner_product(a.begin(), a.end(), b.begin(), 0);

    std::cout << "Скалярное произведение: " << dotProduct << std::endl;

    return 0;
}`
      },
      {
        id: "task4",
        title: "Задача 4. Префиксные (частичные) суммы (std::partial_sum)",
        conditions: [
          "Дан вектор дневных доходов: <code>{120, 250, 180, 300, 150}</code>.",
          "Создайте второй вектор такого же размера и запишите в него нарастающий итог по дням с помощью <code>std::partial_sum</code>.",
          "Выведите элементы результирующего вектора."
        ],
        solution: `#include <iostream>
#include <vector>
#include <numeric>

int main() {
    std::vector<int> dailyIncome = {120, 250, 180, 300, 150};
    std::vector<int> cumulativeIncome(dailyIncome.size());

    std::partial_sum(dailyIncome.begin(), dailyIncome.end(), cumulativeIncome.begin());

    std::cout << "Нарастающий итог: ";
    for (int val : cumulativeIncome) {
        std::cout << val << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task5",
        title: "Задача 5. Разности соседних элементов (std::adjacent_difference)",
        conditions: [
          "Создайте вектор показаний счётчика: <code>{1000, 1045, 1110, 1150, 1230}</code>.",
          "С помощью <code>std::adjacent_difference</code> вычислите разницу между соседними показаниями и сохраните результат в новый вектор.",
          "Выведите полученный вектор разностей в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <numeric>

int main() {
    std::vector<int> readings = {1000, 1045, 1110, 1150, 1230};
    std::vector<int> diffs(readings.size());

    std::adjacent_difference(readings.begin(), readings.end(), diffs.begin());

    std::cout << "Разности показаний: ";
    for (int d : diffs) {
        std::cout << d << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task6",
        title: "Задача 6. НОД и НОК двух чисел (std::gcd и std::lcm)",
        conditions: [
          "Задайте две целочисленные переменные <code>a = 36</code> и <code>b = 48</code>.",
          "Используя функции <code>std::gcd</code> и <code>std::lcm</code> (стандарт C++17), найдите их наибольший общий делитель и наименьшее общее кратное.",
          "Выведите оба значения в консоль."
        ],
        solution: `#include <iostream>
#include <numeric>

int main() {
    int a = 36;
    int b = 48;

    int greatestDivisor = std::gcd(a, b);
    int leastMultiple = std::lcm(a, b);

    std::cout << "НОД(" << a << ", " << b << ") = " << greatestDivisor << std::endl;
    std::cout << "НОК(" << a << ", " << b << ") = " << leastMultiple << std::endl;

    return 0;
}`
      },
      {
        id: "task7",
        title: "Задача 7. Безопасное вычисление среднего значения (std::midpoint)",
        conditions: [
          "Задайте два больших целых числа, сумма которых может вызвать переполнение типа <code>int</code> (например, <code>2000000000</code> и <code>2100000000</code>).",
          "Вычислите их среднее арифметическое без переполнения с помощью функции <code>std::midpoint</code> (стандарт C++20).",
          "Выведите результат в консоль."
        ],
        solution: `#include <iostream>
#include <numeric>

int main() {
    int low = 2000000000;
    int high = 2100000000;

    int mid = std::midpoint(low, high);

    std::cout << "Среднее значение: " << mid << std::endl;

    return 0;
}`
      },
      {
        id: "task8",
        title: "Задача 8. Суммирование с преобразованием (std::transform_reduce)",
        conditions: [
          "Дан вектор целых чисел <code>{1, 2, 3, 4, 5}</code>.",
          "Используя алгоритм <code>std::transform_reduce</code> (стандарт C++17), вычислите сумму квадратов всех элементов вектора за один проход.",
          "Выведите итоговую сумму в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <numeric>
#include <functional>

int main() {
    std::vector<int> nums = {1, 2, 3, 4, 5};

    int sumOfSquares = std::transform_reduce(
        nums.begin(),
        nums.end(),
        0,
        std::plus<>(),
        [](int x) { return x * x; }
    );

    std::cout << "Сумма квадратов: " << sumOfSquares << std::endl;

    return 0;
}`
      }
    ]
  };