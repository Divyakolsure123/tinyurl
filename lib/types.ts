export interface Link {
  _id?: string
  code: string
  originalUrl: string
  clicks: number
  createdAt: Date
  lastClicked?: Date
}

export interface LinkResponse {
  code: string
  originalUrl: string
  clicks: number
  createdAt: string
  lastClicked?: string
}
