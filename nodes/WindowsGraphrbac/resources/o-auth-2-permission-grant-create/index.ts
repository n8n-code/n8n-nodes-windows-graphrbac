import type { INodeProperties } from 'n8n-workflow';

export const oAuth2PermissionGrantCreateDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					]
				}
			},
			"options": [
				{
					"name": "O Auth 2 Permission Grant Create",
					"value": "O Auth 2 Permission Grant Create",
					"action": "O Auth 2 Permission Grant Create",
					"description": "Grants OAuth2 permissions for the relevant resource Ids of an app.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/oauth2PermissionGrants"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /{tenantID}/oauth2PermissionGrants",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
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
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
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
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
					]
				}
			}
		},
		{
			"displayName": "Client Id",
			"name": "clientId",
			"type": "string",
			"default": "",
			"description": "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
			"routing": {
				"send": {
					"property": "clientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
					]
				}
			}
		},
		{
			"displayName": "Consent Type",
			"name": "consentType",
			"type": "options",
			"default": "AllPrincipals",
			"description": "Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.",
			"options": [
				{
					"name": "All Principals",
					"value": "AllPrincipals"
				},
				{
					"name": "Principal",
					"value": "Principal"
				}
			],
			"routing": {
				"send": {
					"property": "consentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
					]
				}
			}
		},
		{
			"displayName": "Expiry Time",
			"name": "expiryTime",
			"type": "string",
			"default": "",
			"description": "Expiry time for TTL",
			"routing": {
				"send": {
					"property": "expiryTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"type": "string",
			"default": "",
			"description": "The id of the permission grant",
			"routing": {
				"send": {
					"property": "objectId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
					]
				}
			}
		},
		{
			"displayName": "Odata Type",
			"name": "odata-type",
			"type": "string",
			"default": "",
			"description": "Microsoft.DirectoryServices.OAuth2PermissionGrant",
			"routing": {
				"send": {
					"property": "odata.type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
					]
				}
			}
		},
		{
			"displayName": "Principal Id",
			"name": "principalId",
			"type": "string",
			"default": "",
			"description": "When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.",
			"routing": {
				"send": {
					"property": "principalId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resourceId",
			"type": "string",
			"default": "",
			"description": "Object Id of the resource you want to grant",
			"routing": {
				"send": {
					"property": "resourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"type": "string",
			"default": "",
			"description": "Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read",
			"routing": {
				"send": {
					"property": "scope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "Start time for TTL",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Create"
					],
					"operation": [
						"O Auth 2 Permission Grant Create"
					]
				}
			}
		},
];
