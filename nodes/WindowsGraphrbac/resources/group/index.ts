import type { INodeProperties } from 'n8n-workflow';

export const groupDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					]
				}
			},
			"options": [
				{
					"name": "Groups List",
					"value": "Groups List",
					"action": "Groups List",
					"description": "Gets list of groups for the current tenant.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups"
						}
					}
				},
				{
					"name": "Groups Create",
					"value": "Groups Create",
					"action": "Groups Create",
					"description": "Create a group in the directory.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups"
						}
					}
				},
				{
					"name": "Groups Add Member",
					"value": "Groups Add Member",
					"action": "Groups Add Member",
					"description": "Add a member to a group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups/{{$parameter[\"groupObjectId\"]}}/$links/members"
						}
					}
				},
				{
					"name": "Groups Remove Member",
					"value": "Groups Remove Member",
					"action": "Groups Remove Member",
					"description": "Remove a member from a group.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups/{{$parameter[\"groupObjectId\"]}}/$links/members/{{$parameter[\"memberObjectId\"]}}"
						}
					}
				},
				{
					"name": "Groups Delete",
					"value": "Groups Delete",
					"action": "Groups Delete",
					"description": "Delete a group from the directory.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups/{{$parameter[\"objectId\"]}}"
						}
					}
				},
				{
					"name": "Groups Get",
					"value": "Groups Get",
					"action": "Groups Get",
					"description": "Gets group information from the directory.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups/{{$parameter[\"objectId\"]}}"
						}
					}
				},
				{
					"name": "Groups Get Member Groups",
					"value": "Groups Get Member Groups",
					"action": "Groups Get Member Groups",
					"description": "Gets a collection of object IDs of groups of which the specified group is a member.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups/{{$parameter[\"objectId\"]}}/getMemberGroups"
						}
					}
				},
				{
					"name": "Groups Get Group Members",
					"value": "Groups Get Group Members",
					"action": "Groups Get Group Members",
					"description": "Gets the members of a group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups/{{$parameter[\"objectId\"]}}/members"
						}
					}
				},
				{
					"name": "Groups Is Member Of",
					"value": "Groups Is Member Of",
					"action": "Groups Is Member Of",
					"description": "Checks whether the specified user, group, contact, or service principal is a direct or transitive member of the specified group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/isMemberOf"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "The filter to apply to the operation.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups List"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups List"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups List"
					]
				}
			}
		},
		{
			"displayName": "POST /{tenantID}/groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "Group display name",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Mail Enabled",
			"name": "mailEnabled",
			"type": "options",
			"default": true,
			"description": "Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.",
			"options": [
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"property": "mailEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Mail Nickname",
			"name": "mailNickname",
			"type": "string",
			"default": "",
			"description": "Mail nickname",
			"routing": {
				"send": {
					"property": "mailNickname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Security Enabled",
			"name": "securityEnabled",
			"type": "options",
			"default": true,
			"description": "Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.",
			"options": [
				{
					"name": "True",
					"value": true
				}
			],
			"routing": {
				"send": {
					"property": "securityEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Create"
					]
				}
			}
		},
		{
			"displayName": "POST /{tenantID}/groups/{groupObjectId}/$links/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Add Member"
					]
				}
			}
		},
		{
			"displayName": "Group Object Id",
			"name": "groupObjectId",
			"required": true,
			"description": "The object ID of the group to which to add the member.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Add Member"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Add Member"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Add Member"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Url",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "A member object URL, such as \"https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd\", where \"0b1f9851-1bf0-433f-aec3-cb9272f093dc\" is the tenantId and \"f260bbc4-c254-447b-94cf-293b5ec434dd\" is the objectId of the member (user, application, servicePrincipal, group) to be added.",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Add Member"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{tenantID}/groups/{groupObjectId}/$links/members/{memberObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Remove Member"
					]
				}
			}
		},
		{
			"displayName": "Group Object Id",
			"name": "groupObjectId",
			"required": true,
			"description": "The object ID of the group from which to remove the member.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Remove Member"
					]
				}
			}
		},
		{
			"displayName": "Member Object Id",
			"name": "memberObjectId",
			"required": true,
			"description": "Member object id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Remove Member"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Remove Member"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Remove Member"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{tenantID}/groups/{objectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Delete"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the group to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Delete"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Delete"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /{tenantID}/groups/{objectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the user for which to get group information.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get"
					]
				}
			}
		},
		{
			"displayName": "POST /{tenantID}/groups/{objectId}/getMemberGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the group for which to get group membership.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get Member Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Security Enabled Only",
			"name": "securityEnabledOnly",
			"type": "boolean",
			"default": true,
			"description": "If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.",
			"routing": {
				"send": {
					"property": "securityEnabledOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /{tenantID}/groups/{objectId}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get Group Members"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the group whose members should be retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get Group Members"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get Group Members"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Get Group Members"
					]
				}
			}
		},
		{
			"displayName": "POST /{tenantID}/isMemberOf",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Is Member Of"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Is Member Of"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Is Member Of"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Id",
			"name": "groupId",
			"type": "string",
			"default": "",
			"description": "The object ID of the group to check.",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Is Member Of"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Member Id",
			"name": "memberId",
			"type": "string",
			"default": "",
			"description": "The object ID of the contact, group, user, or service principal to check for membership in the specified group.",
			"routing": {
				"send": {
					"property": "memberId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group"
					],
					"operation": [
						"Groups Is Member Of"
					]
				}
			}
		},
];
