// ЗАВДАННЯ 1
class Car {
    constructor(manufacturer, model, year, averageSpeed) {
        this.manufacturer = manufacturer;
        this.model = model;
        this.year = year;
        this.averageSpeed = averageSpeed;
    }

    showInfo() {
        return `
            <p><b>Виробник:</b> ${this.manufacturer}</p>
            <p><b>Модель:</b> ${this.model}</p>
            <p><b>Рік випуску:</b> ${this.year}</p>
            <p><b>Середня швидкість:</b> ${this.averageSpeed} км/год</p>
        `;
    }

    calculateTime(distance) {
        let drivingTime = distance / this.averageSpeed;
        let breaks = Math.floor(drivingTime / 4);
        return drivingTime + breaks;
    }
}

const car = new Car("Audi", "A6", 2019, 90);

document.getElementById("carInfo").innerHTML =
    car.showInfo() +
    `<p><b>Час для подолання 720 км:</b> 
    ${car.calculateTime(720).toFixed(2)} год</p>`;

// ЗАВДАННЯ 2
class Fraction {
    constructor(numerator, denominator) {
        this.numerator = numerator;
        this.denominator = denominator;
    }

    add(other) {
        return new Fraction(
            this.numerator * other.denominator + other.numerator * this.denominator,
            this.denominator * other.denominator
        ).reduce();
    }

    subtract(other) {
        return new Fraction(
            this.numerator * other.denominator - other.numerator * this.denominator,
            this.denominator * other.denominator
        ).reduce();
    }

    multiply(other) {
        return new Fraction(
            this.numerator * other.numerator,
            this.denominator * other.denominator
        ).reduce();
    }

    divide(other) {
        return new Fraction(
            this.numerator * other.denominator,
            this.denominator * other.numerator
        ).reduce();
    }

    reduce() {
        function gcd(a, b) {
            return b === 0 ? a : gcd(b, a % b);
        }
        let d = gcd(this.numerator, this.denominator);
        return new Fraction(this.numerator / d, this.denominator / d);
    }

    toString() {
        return `${this.numerator}/${this.denominator}`;
    }
}

const f1 = new Fraction(3, 4);
const f2 = new Fraction(5, 6);

document.getElementById("fractionInfo").innerHTML = `
    <p><b>Перший дріб:</b> ${f1.toString()}</p>
    <p><b>Другий дріб:</b> ${f2.toString()}</p>
    <p><b>Додавання:</b> ${f1.add(f2).toString()}</p>
    <p><b>Віднімання:</b> ${f1.subtract(f2).toString()}</p>
    <p><b>Множення:</b> ${f1.multiply(f2).toString()}</p>
    <p><b>Ділення:</b> ${f1.divide(f2).toString()}</p>
`;

// ЗАВДАННЯ 3 
class Time {
    constructor(hours, minutes, seconds) {
        this.hours = hours;
        this.minutes = minutes;
        this.seconds = seconds;
    }

    showTime() {
        return `${this.hours}:${this.minutes}:${this.seconds}`;
    }

    addSeconds(sec) {
        let total = this.hours * 3600 + this.minutes * 60 + this.seconds + sec;
        this.hours = Math.floor(total / 3600) % 24;
        this.minutes = Math.floor(total / 60) % 60;
        this.seconds = total % 60;
    }

    addMinutes(min) {
        this.addSeconds(min * 60);
    }

    addHours(h) {
        this.addSeconds(h * 3600);
    }
}

const time = new Time(20, 30, 45);
time.addSeconds(30);

document.getElementById("timeInfo").innerHTML = `
    <p><b>Початковий час:</b> 20:30:45</p>
    <p><b>Після додавання 30 секунд:</b> ${time.showTime()}</p>
`;
