export type ChatItem = {
  name: string
  phone: string
  lastOnlineTime: Date | null
  msgList: MsgItem[]
  id: number
}

export type MsgItem = {
  text: string
  time: Date
  fromMe: boolean
  id: string
}