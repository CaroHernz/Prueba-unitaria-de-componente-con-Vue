import { mount } from '@vue/test-utils'
import Header from '../src/components/Header.vue'

describe('Header', ()=> {
    // test 1
    it('debe recibir y mostrar el título como prop', () => {
        const titulo = 'Título de prueba'
        const wrapper = mount(Header,{
            props:{titulo}
        })

        expect(wrapper.text()).toContain(titulo)
        expect(wrapper.props().titulo).toBe(titulo)
    })
    // test 2
    it('debe recibir y usar tanto el título como el color como props', () => {
        const titulo = 'Título de prueba con color'
        const color = 'rgb(255, 87, 51)'
        const wrapper = mount(Header, {
            props:{titulo,color}
        })
        expect(wrapper.text()).toContain(titulo)
        expect(wrapper.props().titulo).toBe(titulo)
        expect(wrapper.props().color).toBe(color)

        const headerElement = wrapper.find('.header')
        expect(headerElement.element.style.backgroundColor).toBe(color)
  })
    // test 3 verifica valores default
    it('debe usar valores por defecto cuando no se pasan props', () => {
        const wrapper = mount(Header, {
            props:{
                titulo:'Título por defecto'
            }
        })
        expect(wrapper.props().titulo).toBe('Título por defecto')
        expect(wrapper.props().color).toBe('rgb(44, 62, 80)')

        const headerElement = wrapper.find('.header')
        expect(headerElement.element.style.backgroundColor).toBe('rgb(44, 62, 80)') 
    })
})