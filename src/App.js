import React, { useState, useEffect } from 'react';

// ========== Уровень 1: простые задачи на useState ==========

// 1. Счётчик с кнопкой
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={styles.card}>
      <h3>1. Счётчик</h3>
      <p>Значение: {count}</p>
      <button onClick={() => setCount(count + 1)}>Увеличить</button>
    </div>
  );
}

// 2. Поле ввода с заменой пробелов на _
function InputReplacer() {
  const [text, setText] = useState('');
  const handleChange = (e) => {
    const value = e.target.value;
    const replaced = value.replace(/ /g, '_');
    setText(replaced);
  };
  return (
    <div style={styles.card}>
      <h3>2. Замена пробелов</h3>
      <input type="text" value={text} onChange={handleChange} placeholder="Введите текст" />
      <p>Результат: {text}</p>
    </div>
  );
}

// 3. Переключатель (слайдер)
function ToggleSlider() {
  const [isOn, setIsOn] = useState(false);
  const handleToggle = () => setIsOn(!isOn);
  return (
    <div style={styles.card}>
      <h3>3. Переключатель (слайдер)</h3>
      <input type="range" min="0" max="1" step="1" value={isOn ? 1 : 0} onChange={handleToggle} />
      <p>Состояние: {isOn ? 'Включено' : 'Выключено'}</p>
    </div>
  );
}

// ========== Уровень 2: задачи на useEffect ==========

// 1. Сообщение в консоли при монтировании
function MountMessage() {
  useEffect(() => {
    console.log('Компонент загружен!');
  }, []);
  return (
    <div style={styles.card}>
      <h3>4. Монтирование (console.log)</h3>
      <p>Откройте консоль браузера</p>
    </div>
  );
}

// 2. Счётчик с логом изменений
function CounterWithLog() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log(`Счётчик изменился: ${count}`);
  }, [count]);
  return (
    <div style={styles.card}>
      <h3>5. Счётчик с логом</h3>
      <p>Значение: {count}</p>
      <button onClick={() => setCount(count + 1)}>Увеличить</button>
    </div>
  );
}

// 3. Часы с кнопкой Стоп
function Clock() {
  const [time, setTime] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);
  useEffect(() => {
    let intervalId;
    if (isRunning) {
      intervalId = setInterval(() => setTime(new Date()), 1000);
    }
    return () => clearInterval(intervalId);
  }, [isRunning]);
  const formatTime = (date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };
  return (
    <div style={styles.card}>
      <h3>6. Часы</h3>
      <p>Время: {formatTime(time)}</p>
      <button onClick={() => setIsRunning(false)} disabled={!isRunning}>Стоп</button>
    </div>
  );
}

// 4. Поле ввода с задержкой вывода последнего символа
function DelayedLog() {
  const [inputValue, setInputValue] = useState('');
  useEffect(() => {
    if (inputValue === '') return;
    const timeoutId = setTimeout(() => {
      const lastChar = inputValue[inputValue.length - 1];
      console.log(`Последний введённый символ: ${lastChar}`);
    }, 1000);
    return () => clearTimeout(timeoutId);
  }, [inputValue]);
  return (
    <div style={styles.card}>
      <h3>7. Задержка вывода символа</h3>
      <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Введите текст" />
      <p>Введите что-нибудь, через 1 сек символ появится в консоли</p>
    </div>
  );
}

// ========== Уровень 3: комбинирование useState + useEffect ==========

// 1. Поиск: показывать только гласные
function VowelsOnly() {
  const [text, setText] = useState('');
  const [vowels, setVowels] = useState('');
  useEffect(() => {
    const vowelRegex = /[аеёиоуыэюяaeiou]/gi;
    const found = text.match(vowelRegex);
    setVowels(found ? found.join('') : '');
  }, [text]);
  return (
    <div style={styles.card}>
      <h3>8. Только гласные</h3>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Введите текст" />
      <p>Гласные: {vowels}</p>
    </div>
  );
}

// 2. Таймер обратного отсчёта
function CountdownTimer() {
  const [seconds, setSeconds] = useState(0);
  const [inputSeconds, setInputSeconds] = useState('');
  const [isActive, setIsActive] = useState(false);
  useEffect(() => {
    let intervalId;
    if (isActive && seconds > 0) {
      intervalId = setInterval(() => setSeconds(prev => prev - 1), 1000);
    } else if (seconds === 0 && isActive) {
      setIsActive(false);
    }
    return () => clearInterval(intervalId);
  }, [isActive, seconds]);
  const handleStart = () => {
    const value = parseInt(inputSeconds, 10);
    if (!isNaN(value) && value > 0) {
      setSeconds(value);
      setIsActive(true);
    }
  };
  return (
    <div style={styles.card}>
      <h3>9. Таймер обратного отсчёта</h3>
      <input type="number" value={inputSeconds} onChange={(e) => setInputSeconds(e.target.value)} placeholder="Секунды" />
      <button onClick={handleStart}>Старт</button>
      <p>Осталось: {seconds} сек.</p>
    </div>
  );
}

// 3. Слайдер изображений с автопереключением
const images = [
  'https://via.placeholder.com/300?text=Image+1',
  'https://via.placeholder.com/300?text=Image+2',
  'https://via.placeholder.com/300?text=Image+3'
];
function ImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  useEffect(() => {
    let intervalId;
    if (isPlaying) {
      intervalId = setInterval(() => setCurrentIndex(prev => (prev + 1) % images.length), 5000);
    }
    return () => clearInterval(intervalId);
  }, [isPlaying]);
  const goPrev = () => setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
  const goNext = () => setCurrentIndex(prev => (prev + 1) % images.length);
  return (
    <div style={styles.card}>
      <h3>10. Слайдер изображений</h3>
      <img src={images[currentIndex]} alt={`slide ${currentIndex}`} style={{ width: '250px', height: '250px', objectFit: 'cover' }} />
      <div>
        <button onClick={goPrev}>Назад</button>
        <button onClick={goNext}>Вперёд</button>
        <button onClick={() => setIsPlaying(!isPlaying)}>{isPlaying ? 'Пауза' : 'Старт'}</button>
      </div>
    </div>
  );
}

// ========== Основной компонент App ==========
// Для удобства добавим переключатель, чтобы показывать/скрывать компоненты
function App() {
  const [showAll, setShowAll] = useState(true);
  const [visibleComponents, setVisibleComponents] = useState({
    counter: true,
    inputReplacer: true,
    toggle: true,
    mount: true,
    counterLog: true,
    clock: true,
    delayedLog: true,
    vowels: true,
    countdown: true,
    slider: true
  });

  const toggleComponent = (name) => {
    setVisibleComponents(prev => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div style={styles.container}>
      <h1>Практическая работа: useState + useEffect</h1>
      <div style={styles.controls}>
        <button onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Скрыть все' : 'Показать все'}
        </button>
        {!showAll && (
          <div>
            {Object.keys(visibleComponents).map(key => (
              <label key={key} style={{ marginLeft: '10px' }}>
                <input
                  type="checkbox"
                  checked={visibleComponents[key]}
                  onChange={() => toggleComponent(key)}
                />
                {key}
              </label>
            ))}
          </div>
        )}
      </div>
      <div style={styles.grid}>
        {(showAll || visibleComponents.counter) && <Counter />}
        {(showAll || visibleComponents.inputReplacer) && <InputReplacer />}
        {(showAll || visibleComponents.toggle) && <ToggleSlider />}
        {(showAll || visibleComponents.mount) && <MountMessage />}
        {(showAll || visibleComponents.counterLog) && <CounterWithLog />}
        {(showAll || visibleComponents.clock) && <Clock />}
        {(showAll || visibleComponents.delayedLog) && <DelayedLog />}
        {(showAll || visibleComponents.vowels) && <VowelsOnly />}
        {(showAll || visibleComponents.countdown) && <CountdownTimer />}
        {(showAll || visibleComponents.slider) && <ImageSlider />}
      </div>
    </div>
  );
}

// Простые стили для карточек
const styles = {
  container: {
    fontFamily: 'sans-serif',
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  controls: {
    marginBottom: '20px',
    padding: '10px',
    backgroundColor: '#f0f0f0',
    borderRadius: '8px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '20px'
  },
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '15px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  }
};

export default App;
