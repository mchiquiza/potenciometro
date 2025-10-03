let lectura_adc = 0
let ADC_voltios = 0
basic.forever(function () {
    lectura_adc = pins.analogReadPin(AnalogPin.P0)
    ADC_voltios = lectura_adc / 5 * 1023
    serial.writeString("Valor a convertir ")
    basic.showNumber(lectura_adc)
    serial.writeNumber(lectura_adc)
    serial.writeString("   Voltaje  ")
    serial.writeNumber(ADC_voltios)
    basic.showNumber(ADC_voltios)
    serial.writeLine("_________________________________")
})
