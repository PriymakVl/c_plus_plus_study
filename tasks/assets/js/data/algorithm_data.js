const lessonData = {
    title: "Практические задачи на C++",
    topic: "Стандартные алгоритмы (<algorithm>)",
    footer: "Интерактивные задачи по C++",
    tasks: [
      {
        id: "task1",
        title: "Задача 1. Сортировка и разворот массива",
        conditions: [
          "Создайте <code>std::vector&lt;int&gt;</code> из нескольких целых чисел (например, <code>{7, 2, 9, 1, 5, 3}</code>).",
          "Отсортируйте вектор по возрастанию с помощью функции <code>std::sort</code> из заголовочного файла <code>&lt;algorithm&gt;</code>.",
          "Измените порядок элементов на обратный с помощью <code>std::reverse</code>.",
          "Выведите итоговый вектор в консоль через пробел."
        ],
        solution: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> numbers = {7, 2, 9, 1, 5, 3};

    std::sort(numbers.begin(), numbers.end());
    std::reverse(numbers.begin(), numbers.end());

    std::cout << "Результат: ";
    for (int num : numbers) {
        std::cout << num << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task2",
        title: "Задача 2. Поиск элемента в векторе",
        conditions: [
          "Задайте вектор целых чисел и считайте с клавиатуры искомое число с помощью <code>std::cin</code>.",
          "Найдите первое вхождение числа в векторе, используя <code>std::find</code>.",
          "Если элемент найден, выведите его индекс; иначе выведите сообщение <code>Элемент не найден</code>."
        ],
        solution: `#include <iostream>
#include <vector>
#include <algorithm>
#include <iterator>

int main() {
    std::vector<int> data = {14, 28, 35, 42, 56, 70};
    int target;
    std::cout << "Введите число для поиска: ";
    std::cin >> target;

    auto it = std::find(data.begin(), data.end(), target);

    if (it != data.end()) {
        auto index = std::distance(data.begin(), it);
        std::cout << "Элемент найден на позиции: " << index << std::endl;
    } else {
        std::cout << "Элемент не найден" << std::endl;
    }

    return 0;
}`
      },
      {
        id: "task3",
        title: "Задача 3. Подсчёт элементов по условию",
        conditions: [
          "Дан вектор целых чисел <code>{-5, 12, 0, -3, 8, 19, -1, 4}</code>.",
          "С помощью <code>std::count_if</code> и лямбда-выражения подсчитайте количество положительных чисел (строго больше <code>0</code>).",
          "Выведите полученное количество в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> nums = {-5, 12, 0, -3, 8, 19, -1, 4};

    int positiveCount = std::count_if(nums.begin(), nums.end(), [](int x) {
        return x > 0;
    });

    std::cout << "Количество положительных чисел: " << positiveCount << std::endl;

    return 0;
}`
      },
      {
        id: "task4",
        title: "Задача 4. Поиск минимума и максимума",
        conditions: [
          "Создайте вектор вещественных чисел (температур за неделю).",
          "Используя алгоритм <code>std::minmax_element</code>, найдите одновременно минимальный и максимальный элементы вектора.",
          "Выведите минимальное и максимальное значения в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<double> temps = {18.5, 21.0, 16.2, 24.8, 19.4, 15.9, 22.1};

    auto [minIt, maxIt] = std::minmax_element(temps.begin(), temps.end());

    std::cout << "Минимальная температура: " << *minIt << std::endl;
    std::cout << "Максимальная температура: " << *maxIt << std::endl;

    return 0;
}`
      },
      {
        id: "task5",
        title: "Задача 5. Удаление дубликатов",
        conditions: [
          "Дан вектор с повторяющимися числами: <code>{4, 2, 7, 2, 4, 9, 1, 7, 4}</code>.",
          "Отсортируйте вектор с помощью <code>std::sort</code>.",
          "Удалите подряд идущие дубликаты, применив идиому <code>erase-remove</code> с функцией <code>std::unique</code>.",
          "Выведите вектор уникальных значений."
        ],
        solution: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> items = {4, 2, 7, 2, 4, 9, 1, 7, 4};

    std::sort(items.begin(), items.end());
    auto last = std::unique(items.begin(), items.end());
    items.erase(last, items.end());

    std::cout << "Уникальные элементы: ";
    for (int x : items) {
        std::cout << x << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task6",
        title: "Задача 6. Преобразование элементов (std::transform)",
        conditions: [
          "Создайте исходный вектор целых чисел <code>{1, 2, 3, 4, 5}</code> и пустой вектор такого же размера для результата.",
          "С помощью <code>std::transform</code> и лямбда-функции запишите во второй вектор квадраты элементов первого вектора.",
          "Выведите элементы результирующего вектора."
        ],
        solution: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> source = {1, 2, 3, 4, 5};
    std::vector<int> squares(source.size());

    std::transform(source.begin(), source.end(), squares.begin(), [](int n) {
        return n * n;
    });

    std::cout << "Квадраты чисел: ";
    for (int s : squares) {
        std::cout << s << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task7",
        title: "Задача 7. Проверка условий для диапазона",
        conditions: [
          "Задайте вектор оценок студентов <code>{8, 10, 7, 9, 11, 6}</code>.",
          "С помощью <code>std::all_of</code> проверьте, все ли оценки не ниже <code>6</code> (зачёт).",
          "С помощью <code>std::any_of</code> проверьте, есть ли хотя бы одна оценка <code>12</code>.",
          "Выведите результаты обеих проверок."
        ],
        solution: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> grades = {8, 10, 7, 9, 11, 6};

    bool allPassed = std::all_of(grades.begin(), grades.end(), [](int g) {
        return g >= 6;
    });

    bool hasMaxGrade = std::any_of(grades.begin(), grades.end(), [](int g) {
        return g == 12;
    });

    std::cout << "Все сдали зачёт: " << (allPassed ? "Да" : "Нет") << std::endl;
    std::cout << "Есть оценка 12: " << (hasMaxGrade ? "Да" : "Нет") << std::endl;

    return 0;
}`
      },
      {
        id: "task8",
        title: "Задача 8. Удаление элементов по условию",
        conditions: [
          "Дан вектор целых чисел <code>{10, 15, 22, 33, 40, 51, 60}</code>.",
          "Удалите из вектора все нечётные числа, используя комбинацию <code>vec.erase</code> и <code>std::remove_if</code>.",
          "Выведите оставшиеся чётные числа в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> numbers = {10, 15, 22, 33, 40, 51, 60};

    numbers.erase(
        std::remove_if(numbers.begin(), numbers.end(), [](int x) {
            return x % 2 != 0;
        }),
        numbers.end()
    );

    std::cout << "Чётные числа: ";
    for (int n : numbers) {
        std::cout << n << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      }
    ]
  };