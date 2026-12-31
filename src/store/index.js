import { createStore } from 'vuex'
import gogo from './gogo'

const store = createStore(gogo)

store.dispatch('bindTransport')
store.dispatch('connect', { prompt: false })

export default store

