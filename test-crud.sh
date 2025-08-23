#!/bin/bash

# Test script for full CRUD operations
BASE_URL="http://localhost:4000/api"

echo "🚀 Testing Full CRUD Operations for YouTube Channel Backend"
echo "=========================================================="

# Test Health Check
echo -e "\n1️⃣ Testing Health Check"
curl -s "$BASE_URL/../health" | jq .

# Test Categories CRUD
echo -e "\n\n2️⃣ Testing Categories CRUD Operations"
echo "----------------------------------------"

echo "📋 GET all categories:"
curl -s "$BASE_URL/categories" | jq '.[0:3]' # Show first 3

echo -e "\n➕ POST create new category:"
CREATE_CATEGORY_RESPONSE=$(curl -s -X POST "$BASE_URL/categories" \
  -H "Content-Type: application/json" \
  -d '{"name": "CRUD Test Category", "description": "Testing CRUD operations"}')
echo $CREATE_CATEGORY_RESPONSE | jq .

# Extract category ID for further tests
CATEGORY_ID=$(echo $CREATE_CATEGORY_RESPONSE | jq -r '._id')
echo -e "\n📄 GET category by ID ($CATEGORY_ID):"
curl -s "$BASE_URL/categories/$CATEGORY_ID" | jq .

echo -e "\n✏️ PATCH update category:"
curl -s -X PATCH "$BASE_URL/categories/$CATEGORY_ID" \
  -H "Content-Type: application/json" \
  -d '{"description": "Updated description for CRUD testing"}' | jq .

echo -e "\n🔄 PUT full update category:"
curl -s -X PUT "$BASE_URL/categories/$CATEGORY_ID" \
  -H "Content-Type: application/json" \
  -d '{"name": "Updated CRUD Category", "description": "Fully updated category"}' | jq .

# Test Tags CRUD
echo -e "\n\n3️⃣ Testing Tags CRUD Operations"
echo "--------------------------------"

echo "📋 GET all tags:"
curl -s "$BASE_URL/tags" | jq '.[0:3]' # Show first 3

echo -e "\n➕ POST create new tag:"
CREATE_TAG_RESPONSE=$(curl -s -X POST "$BASE_URL/tags" \
  -H "Content-Type: application/json" \
  -d '{"name": "CRUD Test Tag"}')
echo $CREATE_TAG_RESPONSE | jq .

# Extract tag ID for further tests
TAG_ID=$(echo $CREATE_TAG_RESPONSE | jq -r '._id')
echo -e "\n📄 GET tag by ID ($TAG_ID):"
curl -s "$BASE_URL/tags/$TAG_ID" | jq .

echo -e "\n✏️ PATCH update tag:"
curl -s -X PATCH "$BASE_URL/tags/$TAG_ID" \
  -H "Content-Type: application/json" \
  -d '{"name": "Updated CRUD Tag"}' | jq .

echo -e "\n🔄 PUT full update tag:"
curl -s -X PUT "$BASE_URL/tags/$TAG_ID" \
  -H "Content-Type: application/json" \
  -d '{"name": "Fully Updated CRUD Tag"}' | jq .

# Test Channels CRUD
echo -e "\n\n4️⃣ Testing Channels CRUD Operations"
echo "-------------------------------------"

echo "📋 GET all channels (first 2):"
curl -s "$BASE_URL/channels?limit=2" | jq '.items'

echo -e "\n➕ POST create new channel:"
CREATE_CHANNEL_RESPONSE=$(curl -s -X POST "$BASE_URL/channels" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "CRUD Test Channel",
    "description": "Testing full CRUD operations",
    "category": "Updated CRUD Category",
    "tags": "Updated CRUD Tag",
    "url": "https://www.youtube.com/@crudtestchannel"
  }')
echo $CREATE_CHANNEL_RESPONSE | jq .

# Extract channel ID for further tests
CHANNEL_ID=$(echo $CREATE_CHANNEL_RESPONSE | jq -r '._id')
echo -e "\n📄 GET channel by ID ($CHANNEL_ID):"
curl -s "$BASE_URL/channels/$CHANNEL_ID" | jq .

echo -e "\n✏️ PATCH update channel:"
curl -s -X PATCH "$BASE_URL/channels/$CHANNEL_ID" \
  -H "Content-Type: application/json" \
  -d '{"description": "Updated description via PATCH"}' | jq .

echo -e "\n🔄 PUT full update channel:"
curl -s -X PUT "$BASE_URL/channels/$CHANNEL_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Fully Updated CRUD Channel",
    "description": "Fully updated channel description",
    "category": "Updated CRUD Category",
    "tags": "Updated CRUD Tag, Testing",
    "url": "https://www.youtube.com/@fullyupdatedcrudchannel"
  }' | jq .

# Test Search and Filtering
echo -e "\n\n5️⃣ Testing Search and Filtering"
echo "--------------------------------"

echo "🔍 Search for 'CRUD' in channels:"
curl -s "$BASE_URL/channels?q=CRUD&limit=3" | jq '.items'

echo -e "\n🏷️ Filter by category:"
curl -s "$BASE_URL/channels?category=Updated%20CRUD%20Category&limit=3" | jq '.items'

# Test DELETE operations
echo -e "\n\n6️⃣ Testing DELETE Operations"
echo "-------------------------------"

echo "🗑️ DELETE channel:"
curl -s -X DELETE "$BASE_URL/channels/$CHANNEL_ID" -w "Status: %{http_code}\n"

echo -e "\n🗑️ DELETE tag:"
curl -s -X DELETE "$BASE_URL/tags/$TAG_ID" -w "Status: %{http_code}\n"

echo -e "\n🗑️ DELETE category:"
curl -s -X DELETE "$BASE_URL/categories/$CATEGORY_ID" -w "Status: %{http_code}\n"

# Test Error Handling
echo -e "\n\n7️⃣ Testing Error Handling"
echo "----------------------------"

echo "❌ GET non-existent channel:"
curl -s "$BASE_URL/channels/nonexistentid" | jq .

echo -e "\n❌ POST invalid channel data:"
curl -s -X POST "$BASE_URL/channels" \
  -H "Content-Type: application/json" \
  -d '{"name": "", "url": "invalid-url"}' | jq .

echo -e "\n❌ PUT non-existent channel:"
curl -s -X PUT "$BASE_URL/channels/nonexistentid" \
  -H "Content-Type: application/json" \
  -d '{"name": "Test", "category": "Test", "tags": "Test", "url": "https://example.com"}' | jq .

echo -e "\n\n✅ CRUD Testing Complete!"
echo "=========================="
