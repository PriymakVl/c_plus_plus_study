const lessonData = {
    title: "Практические задачи на C++",
    topic: "Библиотека диапазонов (<ranges>)",
    footer: "Интерактивные задачи по C++",
    tasks: [
      {
        id: "task1",
        title: "Задача 1. Сортировка контейнера напрямую (std::ranges::sort)",
        conditions: [
          "Создайте <code>std::vector&lt;int&gt;</code> из нескольких целых чисел (например, <code>{14, 5, 29, 2, 18, 9}</code>).",
          "Отсортируйте вектор по возрастанию с помощью <code>std::ranges::sort</code> из заголовочного файла <code>&lt;algorithm&gt;</code>, передав сам контейнер без итераторов <code>begin()</code> и <code>end()</code>.",
          "Затем отсортируйте вектор по убыванию, передав третьим аргументом компаратор <code>std::ranges::greater{}</code>.",
          "Выведите итоговый вектор в консоль через пробел."
        ],
        solution: `#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>

int main() {
    std::vector<int> numbers = {14, 5, 29, 2, 18, 9};

    std::ranges::sort(numbers);
    std::ranges::sort(numbers, std::ranges::greater{});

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
        title: "Задача 2. Поиск элемента в диапазоне (std::ranges::find)",
        conditions: [
          'Задайте вектор строк <code>{"C++", "Python", "Rust", "Go", "Java"}</code>.',
          'С помощью <code>std::ranges::find</code> найдите в векторе строку <code>"Rust"</code>.',
          'Проверьте, что возвращённый итератор не равен <code>langs.end()</code>, и замените найденное значение на <code>"Modern C++"</code>.',
          "Выведите обновлённый вектор в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>

int main() {
    std::vector<std::string> langs = {"C++", "Python", "Rust", "Go", "Java"};

    auto it = std::ranges::find(langs, "Rust");

    if (it != langs.end()) {
        *it = "Modern C++";
    }

    for (const auto& lang : langs) {
        std::cout << lang << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task3",
        title: "Задача 3. Фильтрация и преобразование через конвейер (views::filter и views::transform)",
        conditions: [
          "Дан вектор целых чисел <code>{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}</code>.",
          "Используя адаптеры представлений <code>std::views::filter</code> и <code>std::views::transform</code> из заголовка <code>&lt;ranges&gt;</code>, постройте конвейер (<code>|</code>), который отбирает только чётные числа и возводит их в квадрат.",
          "Пройдите по полученному представлению в цикле <code>for</code> и выведите результаты в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <ranges>

int main() {
    std::vector<int> numbers = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};

    auto evenSquares = numbers
        | std::views::filter([](int n) { return n % 2 == 0; })
        | std::views::transform([](int n) { return n * n; });

    std::cout << "Квадраты чётных чисел: ";
    for (int val : evenSquares) {
        std::cout << val << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task4",
        title: "Задача 4. Ограничение и пропуск элементов (views::drop и views::take)",
        conditions: [
          "Создайте вектор целых чисел от <code>1</code> до <code>15</code>.",
          "С помощью представлений <code>std::views::drop(3)</code> и <code>std::views::take(5)</code> пропустите первые <code>3</code> элемента и возьмите следующие <code>5</code>.",
          "Выведите выбранный срез в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <ranges>

int main() {
    std::vector<int> data = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15};

    auto slice = data | std::views::drop(3) | std::views::take(5);

    std::cout << "Срез диапазона: ";
    for (int x : slice) {
        std::cout << x << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task5",
        title: "Задача 5. Генерация бесконечной последовательности (views::iota)",
        conditions: [
          "Используя ленивый генератор <code>std::views::iota(10)</code> без верхней границы, создайте бесконечную последовательность целых чисел, начиная с <code>10</code>.",
          "Отфильтруйте числа, кратные <code>3</code>, и ограничьте выборку первыми <code>6</code> элементами с помощью <code>std::views::take(6)</code>.",
          "Выведите полученные числа в консоль."
        ],
        solution: `#include <iostream>
#include <ranges>

int main() {
    auto multiplesOfThree = std::views::iota(10)
        | std::views::filter([](int n) { return n % 3 == 0; })
        | std::views::take(6);

    std::cout << "Первые 6 чисел >= 10, кратных 3: ";
    for (int n : multiplesOfThree) {
        std::cout << n << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task6",
        title: "Задача 6. Проекции в алгоритмах диапазонов",
        conditions: [
          "Опишите структуру <code>Product</code> с полями <code>std::string name</code> и <code>double price</code>.",
          "Создайте вектор товаров и отсортируйте его по возрастанию цены с помощью <code>std::ranges::sort</code>, передав указатель на поле <code>&amp;Product::price</code> в качестве проекции.",
          "Выведите отсортированный список товаров (название и цену) в консоль."
        ],
        solution: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>

struct Product {
    std::string name;
    double price;
};

int main() {
    std::vector<Product> products = {
        {"Клавиатура", 3500.0},
        {"Мышь", 1800.0},
        {"Монитор", 24000.0},
        {"Коврик", 650.0}
    };

    std::ranges::sort(products, {}, &Product::price);

    for (const auto& p : products) {
        std::cout << p.name << ": " << p.price << " руб." << std::endl;
    }

    return 0;
}`
      },
      {
        id: "task7",
        title: "Задача 7. Обратный проход по диапазону (views::reverse)",
        conditions: [
          'Дан вектор слов <code>{"один", "два", "три", "четыре"}</code>.',
          "Не изменяя исходный вектор в памяти, пройдите по нему в обратном порядке с помощью представления <code>std::views::reverse</code>.",
          "Выведите слова в обратном порядке через пробел."
        ],
        solution: `#include <iostream>
#include <vector>
#include <string>
#include <ranges>

int main() {
    std::vector<std::string> words = {"один", "два", "три", "четыре"};

    std::cout << "В обратном порядке: ";
    for (const auto& w : words | std::views::reverse) {
        std::cout << w << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      },
      {
        id: "task8",
        title: "Задача 8. Работа с парами ключ-значение (views::keys и views::values)",
        conditions: [
          "Создайте <code>std::map&lt;std::string, int&gt;</code> с названиями городов и их населением (в тысячах).",
          "Используя адаптеры <code>std::views::keys</code> и <code>std::views::values</code>, выведите отдельно список всех городов и список всех значений населения.",
          "Выведите оба списка в консоль."
        ],
        solution: `#include <iostream>
#include <map>
#include <string>
#include <ranges>

int main() {
    std::map<std::string, int> cities = {
        {"Киев", 2950},
        {"Днепр", 980},
        {"Львов", 720},
        {"Одесса", 1010}
    };

    std::cout << "Города: ";
    for (const auto& city : cities | std::views::keys) {
        std::cout << city << " ";
    }
    std::cout << std::endl;

    std::cout << "Население (тыс.): ";
    for (int pop : cities | std::views::values) {
        std::cout << pop << " ";
    }
    std::cout << std::endl;

    return 0;
}`
      }
    ]
  };