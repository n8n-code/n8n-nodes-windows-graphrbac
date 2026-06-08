import type { INodeProperties } from 'n8n-workflow';

export const userDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					]
				}
			},
			"options": [
				{
					"name": "Users List",
					"value": "Users List",
					"action": "Users List",
					"description": "Gets list of users for the current tenant.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/users"
						}
					}
				},
				{
					"name": "Users Create",
					"value": "Users Create",
					"action": "Users Create",
					"description": "Create a new user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/users"
						}
					}
				},
				{
					"name": "Users Get Member Groups",
					"value": "Users Get Member Groups",
					"action": "Users Get Member Groups",
					"description": "Gets a collection that contains the object IDs of the groups of which the user is a member.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/users/{{$parameter[\"objectId\"]}}/getMemberGroups"
						}
					}
				},
				{
					"name": "Users Delete",
					"value": "Users Delete",
					"action": "Users Delete",
					"description": "Delete a user.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"tenantID\"]}}/users/{{$parameter[\"upnOrObjectId\"]}}"
						}
					}
				},
				{
					"name": "Users Get",
					"value": "Users Get",
					"action": "Users Get",
					"description": "Gets user information from the directory.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/users/{{$parameter[\"upnOrObjectId\"]}}"
						}
					}
				},
				{
					"name": "Users Update",
					"value": "Users Update",
					"action": "Users Update",
					"description": "Updates a user.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/{{$parameter[\"tenantID\"]}}/users/{{$parameter[\"upnOrObjectId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users List"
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
						"User"
					],
					"operation": [
						"Users List"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "The expand value for the operation result.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users List"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "(Optional) Set the maximum number of results per response.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users List"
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
						"User"
					],
					"operation": [
						"Users List"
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
						"User"
					],
					"operation": [
						"Users List"
					]
				}
			}
		},
		{
			"displayName": "POST /{tenantID}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Create"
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
						"User"
					],
					"operation": [
						"Users Create"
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
						"User"
					],
					"operation": [
						"Users Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Account Enabled",
			"name": "accountEnabled",
			"type": "boolean",
			"default": true,
			"description": "Whether the account is enabled.",
			"routing": {
				"send": {
					"property": "accountEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Create"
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
			"description": "The display name of the user.",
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
						"User"
					],
					"operation": [
						"Users Create"
					]
				}
			}
		},
		{
			"displayName": "Mail",
			"name": "mail",
			"type": "string",
			"default": "",
			"description": "The primary email address of the user.",
			"routing": {
				"send": {
					"property": "mail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Create"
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
			"description": "The mail alias for the user.",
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
						"User"
					],
					"operation": [
						"Users Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password Profile",
			"name": "passwordProfile",
			"type": "json",
			"default": "{}",
			"description": "The password profile associated with a user.",
			"routing": {
				"send": {
					"property": "passwordProfile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Principal Name",
			"name": "userPrincipalName",
			"type": "string",
			"default": "",
			"description": "The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.",
			"routing": {
				"send": {
					"property": "userPrincipalName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Create"
					]
				}
			}
		},
		{
			"displayName": "POST /{tenantID}/users/{objectId}/getMemberGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the user for which to get group membership.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Get Member Groups"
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
						"User"
					],
					"operation": [
						"Users Get Member Groups"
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
						"User"
					],
					"operation": [
						"Users Get Member Groups"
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
						"User"
					],
					"operation": [
						"Users Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{tenantID}/users/{upnOrObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Delete"
					]
				}
			}
		},
		{
			"displayName": "Upn Or Object Id",
			"name": "upnOrObjectId",
			"required": true,
			"description": "The object ID or principal name of the user to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Delete"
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
						"User"
					],
					"operation": [
						"Users Delete"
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
						"User"
					],
					"operation": [
						"Users Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /{tenantID}/users/{upnOrObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Get"
					]
				}
			}
		},
		{
			"displayName": "Upn Or Object Id",
			"name": "upnOrObjectId",
			"required": true,
			"description": "The object ID or principal name of the user for which to get information.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Get"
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
						"User"
					],
					"operation": [
						"Users Get"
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
						"User"
					],
					"operation": [
						"Users Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /{tenantID}/users/{upnOrObjectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Update"
					]
				}
			}
		},
		{
			"displayName": "Upn Or Object Id",
			"name": "upnOrObjectId",
			"required": true,
			"description": "The object ID or principal name of the user to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Update"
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
						"User"
					],
					"operation": [
						"Users Update"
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
						"User"
					],
					"operation": [
						"Users Update"
					]
				}
			}
		},
		{
			"displayName": "Account Enabled",
			"name": "accountEnabled",
			"type": "boolean",
			"default": true,
			"description": "Whether the account is enabled.",
			"routing": {
				"send": {
					"property": "accountEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Update"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "The display name of the user.",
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
						"User"
					],
					"operation": [
						"Users Update"
					]
				}
			}
		},
		{
			"displayName": "Mail",
			"name": "mail",
			"type": "string",
			"default": "",
			"description": "The primary email address of the user.",
			"routing": {
				"send": {
					"property": "mail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Update"
					]
				}
			}
		},
		{
			"displayName": "Mail Nickname",
			"name": "mailNickname",
			"type": "string",
			"default": "",
			"description": "The mail alias for the user.",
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
						"User"
					],
					"operation": [
						"Users Update"
					]
				}
			}
		},
		{
			"displayName": "Password Profile",
			"name": "passwordProfile",
			"type": "json",
			"default": "{}",
			"description": "The password profile associated with a user.",
			"routing": {
				"send": {
					"property": "passwordProfile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Update"
					]
				}
			}
		},
		{
			"displayName": "User Principal Name",
			"name": "userPrincipalName",
			"type": "string",
			"default": "",
			"description": "The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.",
			"routing": {
				"send": {
					"property": "userPrincipalName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Users Update"
					]
				}
			}
		},
];
