import { Person, DataResponse } from '@/types'

const DATA_URL = 'https://microsoftedge.github.io/Demos/json-dummy-data/5MB.json'
const ITEMS_PER_PAGE = 50

let cachedData: Person[] | null = null

async function fetchCompleteData(): Promise<Person[]> {
  if (cachedData) {
    return cachedData
  }

  try {
    const response = await fetch(DATA_URL)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const rawData: unknown[] = await response.json()
    
    // Transform the data and add missing fields
    cachedData = rawData.map((item, index) => {
      const typedItem = item as Record<string, unknown>
      return {
        id: (typeof typedItem.id === 'string' ? `${typedItem.id}-${index}` : `generated-${index}`),
        name: (typeof typedItem.name === 'string' ? typedItem.name : 'Unknown'),
        language: (typeof typedItem.language === 'string' ? typedItem.language : 'Unknown'),
        bio: (typeof typedItem.bio === 'string' ? typedItem.bio : 'No bio available'),
        version: (typeof typedItem.version === 'number' ? typedItem.version : 1.0),
        createdAt: '2024-01-01', // Fixed value since it doesn't exist in data
        state: 'active' // Fixed value since it doesn't exist in data
      }
    })

    return cachedData
  } catch (error) {
    console.error('Error fetching data:', error)
    throw new Error('Failed to fetch data from the server')
  }
}

export async function fetchPaginatedData(
  page: number = 0, 
  limit: number = ITEMS_PER_PAGE
): Promise<DataResponse> {
  try {
    const allData = await fetchCompleteData()
    const startIndex = page * limit
    const endIndex = startIndex + limit
    const paginatedData = allData.slice(startIndex, endIndex)
    
    return {
      data: paginatedData,
      totalCount: allData.length,
      hasMore: endIndex < allData.length
    }
  } catch (error) {
    throw error
  }
}

export async function searchData(
  query: string, 
  page: number = 0, 
  limit: number = ITEMS_PER_PAGE
): Promise<DataResponse> {
  try {
    const allData = await fetchCompleteData()
    
    const filteredData = allData.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.language.toLowerCase().includes(query.toLowerCase()) ||
      item.bio.toLowerCase().includes(query.toLowerCase())
    )
    
    const startIndex = page * limit
    const endIndex = startIndex + limit
    const paginatedData = filteredData.slice(startIndex, endIndex)
    
    return {
      data: paginatedData,
      totalCount: filteredData.length,
      hasMore: endIndex < filteredData.length
    }
  } catch (error) {
    throw error
  }
}

export async function updatePerson(id: string, updates: Partial<Person>): Promise<Person> {
  const allData = await fetchCompleteData()
  const index = allData.findIndex(item => item.id === id)
  
  if (index === -1) {
    throw new Error('Person not found')
  }
  
  const updatedPerson = { ...allData[index], ...updates }
  
  if (cachedData) {
    cachedData[index] = updatedPerson
  }
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))
  
  return updatedPerson
}