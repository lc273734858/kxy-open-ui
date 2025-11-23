import type { App } from 'vue'
import { Icon } from './Icon'
import {DictSelector} from './DictSelector'

export const setupGlobCom = (app: App<Element>): void => {
  app.component('Icon', Icon)
  app.component('DictSelector', DictSelector)
}
