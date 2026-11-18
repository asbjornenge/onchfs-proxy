import { config } from 'tiny-env-config'

export const RPCS = config('RPCS', '["https://ghostnet.smartpy.io"]', JSON.parse)
export const HTTP_PORT = config('HTTP_PORT', '4000')
export const BLOCKCHAIN = config('BLOCKCHAIN', 'tezos:ghostnet')
export const ROOT_LOCATION = config('ROOT_LOCATION', '/@onchfs.io/')
// Ordered list of file-system contracts to resolve against; the first one that
// knows a CID wins. Empty = the onchfs default contract for BLOCKCHAIN.
export const CONTRACTS = config('CONTRACTS', '[]', JSON.parse)
