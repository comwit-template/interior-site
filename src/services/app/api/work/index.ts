import { resolveActions } from '@/lib/utils'

export * from './types'

import { find } from './actions/find'
import { findAll } from './actions/find-all'
import { findSpaces } from './actions/find-spaces'

export const work = resolveActions({ find, findAll, findSpaces })
