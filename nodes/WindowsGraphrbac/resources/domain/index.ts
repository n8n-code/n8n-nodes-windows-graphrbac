import type { INodeProperties } from 'n8n-workflow';

export const domainDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Domain"
					]
				}
			},
			"options": [
				{
					"name": "Domains List",
					"value": "Domains List",
					"action": "Domains List",
					"description": "Gets a list of domains for the current tenant.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/domains"
						}
					}
				},
				{
					"name": "Domains Get",
					"value": "Domains Get",
					"action": "Domains Get",
					"description": "Gets a specific domain in the current tenant.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/domains/{{$parameter[\"domainName\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/domains",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Domain"
					],
					"operation": [
						"Domains List"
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
						"Domain"
					],
					"operation": [
						"Domains List"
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
						"Domain"
					],
					"operation": [
						"Domains List"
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
						"Domain"
					],
					"operation": [
						"Domains List"
					]
				}
			}
		},
		{
			"displayName": "GET /{tenantID}/domains/{domainName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Domain"
					],
					"operation": [
						"Domains Get"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"required": true,
			"description": "name of the domain.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Domain"
					],
					"operation": [
						"Domains Get"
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
						"Domain"
					],
					"operation": [
						"Domains Get"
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
						"Domain"
					],
					"operation": [
						"Domains Get"
					]
				}
			}
		},
];
