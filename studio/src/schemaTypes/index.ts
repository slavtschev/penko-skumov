import {about, datedEntry} from './about'
import {contact} from './contact'
import {frame} from './frame'
import {home} from './home'
import {restrictedText} from './restrictedText'
import {series} from './series'

export const schemaTypes = [
  // documents
  series,
  frame,
  home,
  about,
  contact,
  // the pieces they are made of
  datedEntry,
  restrictedText,
]
