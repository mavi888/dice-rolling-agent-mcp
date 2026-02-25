#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { McpDiceStack } from '../lib/mcp-dice-stack';

const app = new cdk.App();

new McpDiceStack(app, 'NewMcpDiceStack');