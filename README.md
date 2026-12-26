# is-not-even [![NPM version](https://img.shields.io/npm/v/is-not-even.svg?style=flat)](https://www.npmjs.com/package/is-not-even) [![NPM monthly downloads](https://img.shields.io/npm/dm/is-not-even.svg?style=flat)](https://npmjs.org/package/is-not-even) [![NPM total downloads](https://img.shields.io/npm/dt/is-not-even.svg?style=flat)](https://npmjs.org/package/is-not-even)

> Returns false if the given number is even, and is an integer that does not exceed the JavaScript MAXIMUM_SAFE_INTEGER.

Sick of complicated conditionals? Think modulus is something from 2001: A Space Odessey? Look no further!

Please consider following this project's author, [Sean](https://github.com/scdales), and consider starring the project to show your :heart: and support.

## Install

Install with [npm](https://www.npmjs.com/):

```sh
$ npm install --save is-not-even
```

## Usage

Works with strings or numbers.

```js
const isNotEven = require('is-not-even');

console.log(isNotEven('1')); //=> true
console.log(isNotEven('3')); //=> true

console.log(isNotEven(0)); //=> false
console.log(isNotEven(2)); //=> false
```

## About

<details>
<summary><strong>Contributing</strong></summary>

Pull requests and stars are always welcome. For bugs and feature requests, [please create an issue](../../issues/new).

</details>

<details>
<summary><strong>Running Tests</strong></summary>

Running and reviewing unit tests is a great way to get familiarized with a library and its API. You can run tests with the following command:

```sh
$ npm test
```

</details>

### Author

**Sean**

* [LinkedIn Profile](https://linkedin.com/in/sean-daley-41120498)
* [GitHub Profile](https://github.com/scdales)

### License

Copyright © 2018, [Sean](https://github.com/scdales).
Released under the [MIT License](LICENSE).
