import type { INodeProperties } from 'n8n-workflow';

export const deletedApplicationsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Deleted Applications"
					]
				}
			},
			"options": [
				{
					"name": "Deleted Applications List",
					"value": "Deleted Applications List",
					"action": "Deleted Applications List",
					"description": "Gets a list of deleted applications in the directory.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/deletedApplications"
						}
					}
				},
				{
					"name": "Deleted Applications Restore",
					"value": "Deleted Applications Restore",
					"action": "Deleted Applications Restore",
					"description": "Restores the deleted application in the directory.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"tenantID\"]}}/deletedApplications/{{$parameter[\"objectId\"]}}/restore"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/deletedApplications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Deleted Applications"
					],
					"operation": [
						"Deleted Applications List"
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
						"Deleted Applications"
					],
					"operation": [
						"Deleted Applications List"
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
						"Deleted Applications"
					],
					"operation": [
						"Deleted Applications List"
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
						"Deleted Applications"
					],
					"operation": [
						"Deleted Applications List"
					]
				}
			}
		},
		{
			"displayName": "POST /{tenantID}/deletedApplications/{objectId}/restore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Deleted Applications"
					],
					"operation": [
						"Deleted Applications Restore"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "Application object ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Deleted Applications"
					],
					"operation": [
						"Deleted Applications Restore"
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
						"Deleted Applications"
					],
					"operation": [
						"Deleted Applications Restore"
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
						"Deleted Applications"
					],
					"operation": [
						"Deleted Applications Restore"
					]
				}
			}
		},
];
