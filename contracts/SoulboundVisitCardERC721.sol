// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SoulboundVisitCardERC721 is ERC721, Ownable {
    uint256 private _nextTokenId = 1;
    
    // Store student data
    struct StudentInfo {
        string name;
        string studentId;
        string course;
        uint256 enrollmentYear;
    }
    
    mapping(uint256 => StudentInfo) private _studentData;
    
    // Base URI for metadata
    string private _baseTokenURI;
    
    constructor(
        address initialOwner,
        string memory baseURI
    ) ERC721("Soulbound Student Card", "SSC") Ownable(initialOwner) {
        _baseTokenURI = baseURI;
    }
    
    // Only owner can mint to students
    function mintStudentCard(
        address studentWallet,
        string memory name,
        string memory studentId,
        string memory course,
        uint256 enrollmentYear
    ) external onlyOwner returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        
        _mint(studentWallet, tokenId);
        
        _studentData[tokenId] = StudentInfo({
            name: name,
            studentId: studentId,
            course: course,
            enrollmentYear: enrollmentYear
        });
        
        return tokenId;
    }
    
    // SOULBOUND: Prevent transfers (except minting/burning)
    function _update(address to, uint256 tokenId, address auth) internal override returns (address) {
        address from = _ownerOf(tokenId);
        require(
            from == address(0) || to == address(0), // Only allow minting (from 0) and burning (to 0)
            "SoulboundVisitCardERC721: This token cannot be transferred"
        );
        return super._update(to, tokenId, auth);
    }
    
    // Override approve functions to disable
    function approve(address to, uint256 tokenId) public override {
        revert("SoulboundVisitCardERC721: This token cannot be approved for transfer");
    }
    
    function setApprovalForAll(address operator, bool approved) public override {
        revert("SoulboundVisitCardERC721: This token cannot be approved for transfer");
    }
    
    // Get student info
    function getStudentInfo(uint256 tokenId) public view returns (
        string memory name,
        string memory studentId,
        string memory course,
        uint256 enrollmentYear
    ) {
        require(ownerOf(tokenId) != address(0), "Token does not exist");
        StudentInfo memory info = _studentData[tokenId];
        return (info.name, info.studentId, info.course, info.enrollmentYear);
    }
    
    // Set base URI (only owner)
    function setBaseURI(string memory newBaseURI) public onlyOwner {
        _baseTokenURI = newBaseURI;
    }
    
    // Override tokenURI to point to your Pinata metadata
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(ownerOf(tokenId) != address(0), "Token does not exist");
        return string(abi.encodePacked(_baseTokenURI, _toString(tokenId), ".json"));
    }
    
    // Helper function to convert uint to string
    function _toString(uint256 value) internal pure returns (string memory) {
        if (value == 0) return "0";
        uint256 temp = value;
        uint256 digits;
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint256(value % 10)));
            value /= 10;
        }
        return string(buffer);
    }
}

