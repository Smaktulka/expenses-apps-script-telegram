class SheetUtil {
  static findLastNotEmptyValueIndex(sheet, columnLetter, rowStart) {
    const range = `${columnLetter}${rowStart}:${columnLetter}`
    const vals = sheet.getRange(range).getValues();
    return vals.filter(String).length + rowStart - 1; 
  }
}
