export interface CVRoleData {
  heading: string;
  employmentType?: string;
  /** If omitted, only the end date is shown. */
  start?: Date;
  /** If omitted, the role is ongoing. */
  end?: Date;
}

export interface CVLinkData {
  text: string;
  description: string;
  url: string;
}

export interface CVEntryData extends CVRoleData {
  organization: string;
  organizationLink?: string;
  location?: string;
  /** Previous roles at the same organization, latest first. */
  earlierRoles?: CVRoleData[];
  /** The paragraphs of the description. */
  description?: string[];
  details?: string[];
  links?: CVLinkData[];
  /** Whether to only show the years of the time frame. */
  noMonth?: boolean;
}
