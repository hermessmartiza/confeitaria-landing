import test from 'node:test'
import assert from 'node:assert/strict'
import {
  createPresentation, relevantModules, visibleSections,
  sliceCalculation, festivalCalculation, savingsCalculation,
} from './model.js'

test('diagnóstico desconhecido não vira recurso confirmado', () => {
  const presentation = createPresentation()
  assert.equal(relevantModules(presentation).some(({ key }) => key === 'tables'), false)
  assert.equal(visibleSections(presentation).some(({ key }) => key === 'festival'), false)
  presentation.diagnosis.tables = 'yes'
  presentation.diagnosis.festival = 'yes'
  assert.equal(relevantModules(presentation).some(({ key }) => key === 'tables'), true)
  assert.equal(visibleSections(presentation).some(({ key }) => key === 'festival'), true)
})

test('caso exige autorização e fonte', () => {
  const presentation = createPresentation()
  presentation.sections.find(({ key }) => key === 'case').enabled = true
  presentation.caseStudy = { name: 'Loja exemplo', summary: 'Resumo', source: 'Contrato', authorized: false }
  assert.equal(visibleSections(presentation).some(({ key }) => key === 'case'), false)
  presentation.caseStudy.authorized = true
  assert.equal(visibleSections(presentation).some(({ key }) => key === 'case'), true)
})

test('fatia de R$ 25 com 40% exige R$ 41,67 e rende R$ 15 no mesmo preço', () => {
  const result = sliceCalculation(25, 40)
  assert.equal(result.necessary, 41.67)
  assert.equal(result.samePriceReceipt, 15)
  assert.equal(sliceCalculation(25, 100), null)
  assert.equal(sliceCalculation(25, 80, 20), null)
  assert.equal(sliceCalculation(-25, 40), null)
  assert.equal(sliceCalculation(25, -1), null)
})

test('festival de 300 fatias a R$ 25 com 40% mantém a decomposição correta', () => {
  const presentation = createPresentation()
  assert.deepEqual(festivalCalculation(presentation.simulation, presentation.competitor), {
    gross: 7500, fees: 3000, afterFees: 4500,
  })
})

test('economia mantém custo residual quando a migração é parcial', () => {
  const presentation = createPresentation()
  presentation.competitor.monthly = 100
  const result = savingsCalculation(presentation)
  assert.equal(result.current, 3100)
  assert.equal(result.projected, 2250)
  assert.equal(result.monthly, 850)
  assert.equal(result.yearOne, 9950)
})
