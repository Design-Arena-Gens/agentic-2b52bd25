import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState<string | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const handleNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num)
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const handleOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(display)
    } else if (operation) {
      const currentValue = previousValue || '0'
      const newValue = calculate(parseFloat(currentValue), inputValue, operation)
      setDisplay(String(newValue))
      setPreviousValue(String(newValue))
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        return firstValue / secondValue
      case '%':
        return firstValue % secondValue
      default:
        return secondValue
    }
  }

  const handleEquals = () => {
    const inputValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const currentValue = parseFloat(previousValue)
      const newValue = calculate(currentValue, inputValue, operation)
      setDisplay(String(newValue))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForOperand(true)
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const handleSign = () => {
    const value = parseFloat(display)
    setDisplay(String(value * -1))
  }

  const handlePercent = () => {
    const value = parseFloat(display)
    setDisplay(String(value / 100))
  }

  const Button = ({ value, onClick, className = '' }: { value: string; onClick: () => void; className?: string }) => (
    <button
      onClick={onClick}
      className={`h-20 text-2xl font-medium rounded-2xl transition-all duration-200 hover:opacity-80 active:scale-95 ${className}`}
    >
      {value}
    </button>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-black/40 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-white/10">
          <div className="mb-6 bg-black/30 rounded-2xl p-6 min-h-32 flex items-end justify-end border border-white/5">
            <div className="text-right">
              {operation && previousValue && (
                <div className="text-purple-300/60 text-lg mb-2">
                  {previousValue} {operation}
                </div>
              )}
              <div className="text-white text-5xl font-light tracking-tight break-all">
                {display}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <Button
              value="AC"
              onClick={handleClear}
              className="bg-gradient-to-br from-gray-600 to-gray-700 text-white"
            />
            <Button
              value="±"
              onClick={handleSign}
              className="bg-gradient-to-br from-gray-600 to-gray-700 text-white"
            />
            <Button
              value="%"
              onClick={handlePercent}
              className="bg-gradient-to-br from-gray-600 to-gray-700 text-white"
            />
            <Button
              value="÷"
              onClick={() => handleOperation('÷')}
              className="bg-gradient-to-br from-purple-500 to-purple-600 text-white"
            />

            <Button
              value="7"
              onClick={() => handleNumber('7')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="8"
              onClick={() => handleNumber('8')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="9"
              onClick={() => handleNumber('9')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="×"
              onClick={() => handleOperation('×')}
              className="bg-gradient-to-br from-purple-500 to-purple-600 text-white"
            />

            <Button
              value="4"
              onClick={() => handleNumber('4')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="5"
              onClick={() => handleNumber('5')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="6"
              onClick={() => handleNumber('6')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="-"
              onClick={() => handleOperation('-')}
              className="bg-gradient-to-br from-purple-500 to-purple-600 text-white"
            />

            <Button
              value="1"
              onClick={() => handleNumber('1')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="2"
              onClick={() => handleNumber('2')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="3"
              onClick={() => handleNumber('3')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="+"
              onClick={() => handleOperation('+')}
              className="bg-gradient-to-br from-purple-500 to-purple-600 text-white"
            />

            <Button
              value="0"
              onClick={() => handleNumber('0')}
              className="col-span-2 bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="."
              onClick={handleDecimal}
              className="bg-gradient-to-br from-slate-700 to-slate-800 text-white"
            />
            <Button
              value="="
              onClick={handleEquals}
              className="bg-gradient-to-br from-purple-500 to-purple-600 text-white"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
