import React, { useId, useState } from "react";
import styled from "styled-components";

import { CVRoleData, formatDate } from "../../../lib";
import { ChevronIcon, color, mediaQuery } from "../../../theme";
import { FlexColumn, FlexRow } from "../../shared";
import { CVEntryProps } from "./cv-entry.props";

const dateColumnWidth = "155px";

const Container = styled.div<{ $isActive: boolean; $isExpandable: boolean }>`
  background-color: ${(props) =>
    color(props.$isActive ? "cvActiveBackground" : "cvBackground")};
  border-radius: 10px;
  cursor: ${(props) => (props.$isExpandable ? "pointer" : "auto")};
`;

const Overview = styled(FlexRow)`
  gap: 10px;
  padding: 10px;
`;

const OverviewContent = styled(FlexColumn)`
  flex: 1;
  gap: 10px;
  min-width: 0;
`;

const OrganizationContainer = styled(FlexColumn)`
  gap: 3px;
`;

const OrganizationHeading = styled.h2`
  font-size: 22px;
  font-weight: 700;
`;

const StyledLink = styled.a`
  border-radius: 5px;
  color: inherit;

  &:focus-visible {
    outline: 2px solid ${color("focus")};
    outline-offset: 2px;
  }
`;

const OrganizationLink = styled(StyledLink)`
  text-decoration: none;

  &:any-link:hover,
  &:any-link:active {
    text-decoration: underline;
  }
`;

const Role = styled.div`
  align-items: baseline;
  display: grid;
  grid-template-columns: ${dateColumnWidth} minmax(0, 1fr);

  ${mediaQuery("phoneOnly")} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const RoleDates = styled(FlexColumn)`
  font-weight: 600;
  gap: 3px;

  ${mediaQuery("phoneOnly")} {
    flex-direction: row;
  }
`;

const RoleTitle = styled(FlexColumn)`
  gap: 3px;

  ${mediaQuery("phoneOnly")} {
    align-items: baseline;
    column-gap: 8px;
    flex-flow: row wrap;
  }
`;

const RoleHeading = styled.h3`
  font-size: 18px;
  font-weight: 600;
`;

const DetailList = styled.ul`
  font-size: 18px;
  margin: 0;
  padding-left: 20px;

  ${mediaQuery("phoneOnly")} {
    box-sizing: border-box;
    width: 100%;
  }
`;

const Toggle = styled.button`
  align-self: flex-start;
  background: none;
  border: none;
  border-radius: 5px;
  color: inherit;
  cursor: pointer;
  display: flex;
  padding: 0;

  &:focus-visible {
    outline: 2px solid ${color("focus")};
  }
`;

const StyledChevronIcon = styled(ChevronIcon)<{ $isExpanded: boolean }>`
  transform: rotate(${(props) => (props.$isExpanded ? 180 : 0)}deg);
  transition: transform 0.2s;
`;

const Description = styled(FlexColumn)`
  font-size: 18px;
  gap: 10px;
  padding: 0 10px 10px calc(10px + ${dateColumnWidth});

  ${mediaQuery("phoneOnly")} {
    padding-left: 10px;
  }
`;

const Preview = styled.p`
  -webkit-box-orient: vertical;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  overflow: hidden;
`;

export const CVEntry: React.FC<CVEntryProps> = (props) => {
  const {
    heading,
    employmentType,
    start,
    end,
    organization,
    organizationLink,
    location,
    earlierRoles = [],
    description,
    details,
    links,
    noDay,
    noMonth,
    ...rest
  } = props;

  const [isExpanded, setIsExpanded] = useState(false);
  const descriptionId = useId();

  const isExpandable = Boolean(description || links);
  const roles: CVRoleData[] = [
    { heading, employmentType, start, end },
    ...earlierRoles,
  ];

  const handleClick = (event: React.MouseEvent) => {
    const target = event.target as Element;
    if (target.closest("a")) return;

    // Selecting text should not toggle the entry.
    const isSelecting = window.getSelection()?.isCollapsed === false;
    if (isSelecting && !target.closest("button")) return;

    setIsExpanded(!isExpanded);
  };

  return (
    <Container
      $isActive={!end}
      $isExpandable={isExpandable}
      {...rest}
      onClick={isExpandable ? handleClick : undefined}
    >
      <Overview>
        <OverviewContent>
          <OrganizationContainer>
            <OrganizationHeading>
              <OrganizationLink
                href={organizationLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {organization}
              </OrganizationLink>
            </OrganizationHeading>
            {location && <p>{location}</p>}
          </OrganizationContainer>
          {roles.map((role, index) => (
            <Role key={`${role.heading} ${role.start?.getTime()}`}>
              <RoleDates>
                {role.start && (
                  <p>{formatDate(role.start, noDay, noMonth)} -</p>
                )}
                <p>
                  {role.end ? formatDate(role.end, noDay, noMonth) : "present"}
                </p>
              </RoleDates>
              <RoleTitle>
                <RoleHeading>{role.heading}</RoleHeading>
                {role.employmentType && <p>{role.employmentType}</p>}
                {details && index === roles.length - 1 && (
                  <DetailList>
                    {details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </DetailList>
                )}
              </RoleTitle>
            </Role>
          ))}
        </OverviewContent>
        {isExpandable && (
          <Toggle
            type="button"
            aria-label={`Details about ${heading} at ${organization}`}
            aria-expanded={isExpanded}
            aria-controls={descriptionId}
          >
            <StyledChevronIcon $isExpanded={isExpanded} aria-hidden />
          </Toggle>
        )}
      </Overview>
      {isExpandable && (isExpanded || description) && (
        <Description id={descriptionId}>
          {isExpanded ? (
            description?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
          ) : (
            <Preview>{description?.join(" ")}</Preview>
          )}
          {isExpanded &&
            links?.map((link) => (
              <p key={link.url}>
                <StyledLink
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.text}
                </StyledLink>{" "}
                ({link.description})
              </p>
            ))}
        </Description>
      )}
    </Container>
  );
};
