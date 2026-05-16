export interface Result<T> {
  code: number
  message: string
  data: T
}

export interface PageResult<T> {
  total: number
  pages: number
  current: number
  records: T[]
}

export interface ServiceCategory {
  id: number
  name: string
  icon: string
  sort: number
}

export interface ServiceItem {
  id: number
  categoryId: number
  name: string
  description: string
  price: number
  unit: string
  duration: number
  cover: string
}

export interface Order {
  id: number
  orderNo: string
  serviceId: number
  serviceName: string
  appointmentTime: string
  totalAmount: number
  status: number
  remark: string
}
