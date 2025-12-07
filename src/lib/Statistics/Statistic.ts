import Wrapped from "../Wrapped";

export default abstract class Statistic<StaticData> {
  protected startDate?: Date;
  protected endDate?: Date;

  constructor(protected wrapped: Wrapped) {
    this.startDate = wrapped.startDate;
    this.endDate = wrapped.endDate;
  }

  abstract calculateResult(): StaticData;
  abstract getDefaultValue(): StaticData;

  /**
   * Filter items by a date range
   * @param items Array of items with a date field
   * @param dateField The field name containing the date
   * @returns Filtered array
   */
  protected filterByDateRange<T extends Record<string, any>>(
    items: T[],
    dateField: string = "Date"
  ): T[] {
    if (!this.startDate && !this.endDate) return items;

    return items.filter((item) => {
      const dateValue = item[dateField];
      if (!dateValue) return true;

      const itemDate = new Date(dateValue);
      if (isNaN(itemDate.getTime())) return true;

      if (this.startDate && itemDate < this.startDate) return false;
      if (this.endDate && itemDate > this.endDate) return false;
      return true;
    });
  }
}
