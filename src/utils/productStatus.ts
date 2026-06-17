
import { COLORS } from '../theme/colors'

export type ExpiryStatus = 'valido' | 'proximo' | 'vencido'

export interface ExpiryInfo {
  status: ExpiryStatus
  daysLeft: number
  label: string
  color: string
}

const DIAS_ALERTA = 5

export function getDaysLeft(expiryDate: string): number {
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)

  const validade = new Date(expiryDate)
  validade.setHours(0, 0, 0, 0)

  const diffMs = validade.getTime() - hoje.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

export function getExpiryInfo(expiryDate: string): ExpiryInfo {
  const daysLeft = getDaysLeft(expiryDate)

  if (daysLeft < 0) {
    return {
      status: 'vencido',
      daysLeft,
      label: daysLeft === -1 ? 'Venceu ontem' : `Venceu ha ${Math.abs(daysLeft)} dias`,
      color: COLORS.danger,
    }
  }

  if (daysLeft <= DIAS_ALERTA) {
    return {
      status: 'proximo',
      daysLeft,
      label:
        daysLeft === 0
          ? 'Vence hoje'
          : daysLeft === 1
          ? 'Vence amanha'
          : `Vence em ${daysLeft} dias`,
      color: COLORS.warning,
    }
  }

  return {
    status: 'valido',
    daysLeft,
    label: `Valido por ${daysLeft} dias`,
    color: COLORS.primary,
  }
}

export function formatDateBR(date: string): string {
  const [ano, mes, dia] = date.split('-')
  return `${dia}/${mes}/${ano}`
}
