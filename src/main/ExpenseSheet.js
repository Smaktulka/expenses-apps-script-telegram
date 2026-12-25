const columnsLetters = {
  'date':             'A',
  'category':         'C',
  'buyer':            'E',
  'description':      'F',
  'amount':           'G',
  'category_list':    'H'
}

const totalCell = 'J23'

class Expense {
  constructor(today, category, userName, description, amount) {
    this.today = today
    this.category = category
    this.userName = userName
    this.description = description
    this.amount = amount 
  }
}

class ExpenseSheet {
  constructor() {
    this.sheet = SpreadsheetApp.getActiveSheet()
  }

  getCategories() {
    const lastCategory = SheetUtil.findLastNotEmptyValueIndex(this.sheet, columnsLetters['category_list'], 2)
    const rangeStart = `${columnsLetters['category_list']}2`
    const rangeEnd = `${columnsLetters['category_list']}${lastCategory}`

    return this.sheet.getRange(`${rangeStart}:${rangeEnd}`).getValues().flat()
  }

  getTotal() {
    return this.sheet.getRange(totalCell).getValue();
  }

  addExpense(expense) {
    const row = [
      expense.today,                    // A
      "Расход",                         // B
      expense.category,                 // C
      "",                               // D
      expense.userName,                 // E
      expense.description,              // F
      expense.amount                    // G
    ]
    
    const lastEntry = SheetUtil.findLastNotEmptyValueIndex(this.sheet, columnsLetters['amount'], 1)
    const entryStart = `${columnsLetters['date']}${lastEntry + 1}`
    const entryEnd = `${columnsLetters['amount']}${lastEntry + 1}`

    this.sheet.getRange(`${entryStart}:${entryEnd}`).setValues([row])
  }
}