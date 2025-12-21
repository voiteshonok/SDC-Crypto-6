// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract GameCharacterCollectionERC1155 is ERC1155, Ownable {
    using Strings for uint256;
    
    // Constants for our 10 game characters
    uint256 public constant KITTY = 1;
    uint256 public constant BUNNY = 2;
    uint256 public constant DOGGIE = 3;
    uint256 public constant FOXY = 4;
    uint256 public constant BEARY = 5;
    uint256 public constant PANDA = 6;
    uint256 public constant TIGER = 7;
    uint256 public constant LION = 8;
    uint256 public constant WOLFY = 9;
    uint256 public constant EAGLE = 10;
    
    // Base URI for metadata
    string public baseURI;
    
    // Track which token IDs have been created
    uint256[] public allTokenIds;
    
    // Character names for reference
    mapping(uint256 => string) public characterNames;
    
    constructor(
        address initialOwner,
        string memory _baseURI
    ) ERC1155("") Ownable(initialOwner) {
        baseURI = _baseURI;
        
        // Initialize character names
        characterNames[KITTY] = "Magic Kitty";
        characterNames[BUNNY] = "Swift Bunny";
        characterNames[DOGGIE] = "Loyal Doggie";
        characterNames[FOXY] = "Clever Foxy";
        characterNames[BEARY] = "Mighty Beary";
        characterNames[PANDA] = "Gentle Panda";
        characterNames[TIGER] = "Fierce Tiger";
        characterNames[LION] = "Royal Lion";
        characterNames[WOLFY] = "Strategic Wolfy";
        characterNames[EAGLE] = "Majestic Eagle";
        
        // Store all token IDs
        allTokenIds = [KITTY, BUNNY, DOGGIE, FOXY, BEARY, PANDA, TIGER, LION, WOLFY, EAGLE];
    }
    
    // Override URI function for metadata
    function uri(uint256 tokenId) public view override returns (string memory) {
        require(
            tokenId >= KITTY && tokenId <= EAGLE,
            "GameCharacterCollectionERC1155: Invalid token ID"
        );
        
        return string(abi.encodePacked(baseURI, tokenId.toString(), ".json"));
    }
    
    // Get all token IDs
    function getAllTokenIds() public view returns (uint256[] memory) {
        return allTokenIds;
    }
    
    // Get character name by ID
    function getCharacterName(uint256 tokenId) public view returns (string memory) {
        require(
            tokenId >= KITTY && tokenId <= EAGLE,
            "GameCharacterCollectionERC1155: Invalid token ID"
        );
        return characterNames[tokenId];
    }
    
    // Mint single character (owner only)
    function mintCharacter(
        address to,
        uint256 tokenId,
        uint256 amount,
        bytes memory data
    ) public onlyOwner {
        require(
            tokenId >= KITTY && tokenId <= EAGLE,
            "GameCharacterCollectionERC1155: Invalid token ID"
        );
        
        _mint(to, tokenId, amount, data);
    }
    
    // Batch mint multiple characters (owner only)
    function batchMintCharacters(
        address to,
        uint256[] memory tokenIds,
        uint256[] memory amounts,
        bytes memory data
    ) public onlyOwner {
        require(
            tokenIds.length == amounts.length,
            "GameCharacterCollectionERC1155: Arrays length mismatch"
        );
        
        for (uint256 i = 0; i < tokenIds.length; i++) {
            require(
                tokenIds[i] >= KITTY && tokenIds[i] <= EAGLE,
                "GameCharacterCollectionERC1155: Invalid token ID"
            );
        }
        
        _mintBatch(to, tokenIds, amounts, data);
    }
    
    // Mint one of each character (10 NFTs total) - Perfect for your requirement!
    function mintFullCollection(address to) public onlyOwner {
        uint256[] memory ids = new uint256[](10);
        uint256[] memory amounts = new uint256[](10);
        
        for (uint256 i = 0; i < 10; i++) {
            ids[i] = i + 1; // 1 through 10
            amounts[i] = 1; // One of each
        }
        
        _mintBatch(to, ids, amounts, "");
    }
    
    // Batch transfer from one address to another
    function batchTransfer(
        address from,
        address to,
        uint256[] memory ids,
        uint256[] memory amounts,
        bytes memory data
    ) public {
        require(
            from == _msgSender() || isApprovedForAll(from, _msgSender()),
            "GameCharacterCollectionERC1155: Caller is not owner nor approved"
        );
        
        _safeBatchTransferFrom(from, to, ids, amounts, data);
    }
    
    // Set new base URI (owner only)
    function setBaseURI(string memory newBaseURI) public onlyOwner {
        baseURI = newBaseURI;
    }
    
    // Get total number of character types
    function getTotalCharacters() public pure returns (uint256) {
        return 10;
    }
}

